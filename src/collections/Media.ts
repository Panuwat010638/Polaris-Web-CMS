import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import sharp from 'sharp'
import { execSync } from 'child_process'
import fs from 'fs'
import os from 'os'
import { getFFmpegPath, isFFmpegAvailable } from '@/utilities/ffmpeg'

// AWS SDK v3 imports for S3 (compatible with Cloudflare R2)
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import { deleteFromR2, extractR2KeyFromUrl, generateR2Key, getR2PublicUrl } from '@/utilities/r2/r2Utils'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
import { adminGroups } from '@/utilities/adminGroups'

// Initialize S3 client for Cloudflare R2
const s3Client = new S3Client({
  region: 'auto', // Cloudflare R2 uses 'auto' as region
  endpoint: process.env.S3_ENDPOINT || process.env.CLOUDFLARE_R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID || process.env.CLOUDFLARE_R2_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY || '',
  },
  forcePathStyle: true, // Required for R2
})

// Helper functions for file type detection
function isVideoFile(mimeType: string | undefined): boolean {
  return mimeType ? mimeType.startsWith('video/') : false
}

function isImageFile(mimeType: string | undefined): boolean {
  return mimeType ? mimeType.startsWith('image/') : false
}

// Check if file needs conversion
function needsImageConversion(mimeType: string | undefined): boolean {
  if (!mimeType || !isImageFile(mimeType)) return false

  // 1. ถ้าเป็น WebP แล้ว ไม่ต้องแปลง
  if (mimeType.toLowerCase() === 'image/webp') return false

  // 2. แปลงแค่ JPG, PNG, JPEG เท่านั้น
  const convertibleTypes = ['image/png', 'image/jpeg', 'image/jpg']
  return convertibleTypes.includes(mimeType.toLowerCase())
}

function needsVideoConversion(mimeType: string | undefined): boolean {
  if (!mimeType || !isVideoFile(mimeType)) return false

  // 3. ถ้าเป็น WebM แล้ว ไม่ต้องแปลง
  if (mimeType.toLowerCase() === 'video/webm') return false

  // แปลงวิดีโอประเภทอื่นๆ ให้เป็น WebM
  return true
}

function shouldSkipConversion(mimeType: string | undefined): boolean {
  if (!mimeType) return false

  const mimeTypeLower = mimeType.toLowerCase()

  // 4. ไฟล์เอกสาร PDF และอื่นๆ ไม่ต้องแปลง
  const documentTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'text/plain',
    'text/csv',
    'application/json',
    'application/xml',
    'application/zip',
    'application/x-rar-compressed',
    'application/x-7z-compressed',
  ]

  // รูปภาพที่ไม่ต้องแปลง: SVG, GIF และ WebP
  const skipImageTypes = ['image/svg+xml', 'image/gif', 'image/webp']
  
  // วิดีโอที่ไม่ต้องแปลง: WebM
  const skipVideoTypes = ['video/webm']

  return documentTypes.includes(mimeTypeLower) || 
         skipImageTypes.includes(mimeTypeLower) || 
         skipVideoTypes.includes(mimeTypeLower)
}

// Helper function to check if system FFmpeg is available
async function isSystemFFmpegAvailable(): Promise<boolean> {
  return await isFFmpegAvailable()
}

// Convert video using System FFmpeg
async function convertVideoToWebM(inputBuffer: Buffer, originalFilename: string): Promise<Buffer> {
  // ใน serverless environment ไม่สามารถใช้ FFmpeg ได้
  if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
    console.log('🔥 Video conversion not available in serverless environment, returning original buffer');
    throw new Error('Video conversion not available in serverless environment');
  }

  const tempDir = os.tmpdir()
  const inputPath = path.join(tempDir, `input_${Date.now()}_${originalFilename}`)
  const outputPath = path.join(tempDir, `output_${Date.now()}.webm`)
  
  try {
    fs.writeFileSync(inputPath, inputBuffer)
    
    let ffmpegPath = await getFFmpegPath()
    
    // Fix the path if it's in vendor-chunks (Next.js issue)
    if (ffmpegPath.includes('.next') && ffmpegPath.includes('vendor-chunks')) {
      const projectRoot = process.cwd()
      ffmpegPath = path.join(projectRoot, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe')
      console.log('🔥 Using corrected FFmpeg path:', ffmpegPath)
    }
    
    const ffmpegCommand = `"${ffmpegPath}" -i "${inputPath}" -c:v libvpx-vp9 -crf 30 -b:v 0 -b:a 128k -c:a libopus -movflags +faststart "${outputPath}"`
    
    console.log('🔥 Converting video to WebM using FFmpeg...')
    console.log('🔥 FFmpeg command:', ffmpegCommand);
    execSync(ffmpegCommand, { stdio: 'pipe', timeout: 300000 }) // 5 minute timeout
    
    const webmBuffer = fs.readFileSync(outputPath)
    
    // Cleanup
    fs.unlinkSync(inputPath)
    fs.unlinkSync(outputPath)
    
    console.log('🔥 Video conversion completed, buffer size:', webmBuffer.length);
    return webmBuffer
  } catch (error) {
    console.error('🔥 FFmpeg conversion error:', error);
    // Cleanup on error
    try {
      if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath)
      if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath)
    } catch (cleanupError) {
      console.error('Error cleaning up temp files:', cleanupError)
    }
    throw error
  }
}

// Get video metadata - แก้ไขให้ safe สำหรับ development
async function getVideoMetadata(inputBuffer: Buffer, originalFilename: string): Promise<{ width?: number, height?: number, duration?: number }> {
  const tempDir = os.tmpdir()
  const inputPath = path.join(tempDir, `probe_${Date.now()}_${originalFilename}`)
  
  try {
    fs.writeFileSync(inputPath, inputBuffer)
    
    let ffprobePath: string;
    
    try {
      // ใช้ ffmpeg-static เท่านั้น เพื่อหลีกเลี่ยงปัญหา dependency
      let ffmpegPath = await getFFmpegPath()
      
      // Fix the path if it's in vendor-chunks (Next.js issue)
      if (ffmpegPath.includes('.next') && ffmpegPath.includes('vendor-chunks')) {
        const projectRoot = process.cwd()
        ffmpegPath = path.join(projectRoot, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe')
      }
      
      ffprobePath = ffmpegPath.replace('ffmpeg.exe', 'ffprobe.exe').replace('ffmpeg', 'ffprobe');
      console.log('🔥 Using ffmpeg-static ffprobe:', ffprobePath);
    } catch (error) {
      console.error('🔥 FFprobe not available:', error);
      fs.unlinkSync(inputPath);
      return {};
    }
    
    // Verify ffprobe exists
    if (!fs.existsSync(ffprobePath)) {
      console.error('🔥 FFprobe not found at:', ffprobePath);
      fs.unlinkSync(inputPath);
      return {};
    }
    
    const ffprobeCommand = `"${ffprobePath}" -v quiet -print_format json -show_format -show_streams "${inputPath}"`
    
    console.log('🔥 Getting video metadata with ffprobe...');
    const result = execSync(ffprobeCommand, { encoding: 'utf8', timeout: 30000 })
    
    const metadata = JSON.parse(result)
    const videoStream = metadata.streams.find((stream: any) => stream.codec_type === 'video')
    
    fs.unlinkSync(inputPath)
    
    const videoMetadata = {
      width: videoStream?.width,
      height: videoStream?.height,
      duration: parseFloat(metadata.format?.duration || '0'),
    };
    
    console.log('🔥 Video metadata:', videoMetadata);
    return videoMetadata;
  } catch (error) {
    try {
      if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath)
    } catch (cleanupError) {
      console.error('Error cleaning up temp file:', cleanupError)
    }
    console.error('🔥 Error getting video metadata:', error)
    return {}
  }
}

// Helper function to upload to R2 and create local copy - แก้ไขให้มี fallback
async function uploadToR2(buffer: Buffer, key: string, contentType: string = 'image/webp'): Promise<string> {
  const bucketName = process.env.S3_BUCKET || process.env.CLOUDFLARE_R2_BUCKET || ''
  
  if (!bucketName) {
    console.error('🔥 R2 bucket name not configured')
    // สำหรับ serverless ให้ return R2 URL โดยตรงจาก environment
    const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || process.env.S3_PUBLIC_URL
    if (publicUrl) {
      return `${publicUrl}/${key}`;
    }
    throw new Error('R2 configuration incomplete')
  }

  try {
    console.log('🔥 Starting upload to R2, key:', key, 'size:', buffer.length);
    
    // 1. Upload to R2
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: buffer,
      ContentType: contentType,
      CacheControl: 'public, max-age=31536000', // 1 year
    })

    await s3Client.send(command)
    console.log('🔥 Successfully uploaded to R2');
    
    // 2. สำหรับ Vercel/serverless ไม่ต้องสร้างไฟล์ local
    if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
      console.log('🔥 Running in serverless environment, skipping local file creation');
      
      // Return R2 URL โดยตรง
      const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || process.env.S3_PUBLIC_URL
      return publicUrl ? `${publicUrl}/${key}` : `${process.env.S3_ENDPOINT}/${bucketName}/${key}`
    }
    
    // 3. สำหรับ development environment ให้สร้างไฟล์ local
    try {
      const localPath = path.resolve(dirname, '../../public/media', path.basename(key));
      const localDir = path.dirname(localPath);
      
      // สร้าง directory หากไม่มี (เฉพาะ development)
      if (!fs.existsSync(localDir)) {
        fs.mkdirSync(localDir, { recursive: true });
      }
      
      // เขียนไฟล์ local
      fs.writeFileSync(localPath, buffer);
      console.log('🔥 File saved locally:', localPath);
    } catch (localError) {
      console.log('🔥 Could not save local file (expected in serverless):', localError instanceof Error ? localError.message : String(localError));
      // ไม่ throw error เพราะเราอยู่ใน serverless environment
    }
    
    // 4. Return R2 URL
    const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || process.env.S3_PUBLIC_URL
    return publicUrl ? `${publicUrl}/${key}` : `${process.env.S3_ENDPOINT}/${bucketName}/${key}`
  } catch (error) {
    console.error('🔥 Error uploading to R2:', error)
    throw error
  }
}

// Simple file save function for development only
async function saveFileLocally(buffer: Buffer, filename: string): Promise<string> {
  // ใน Vercel/serverless environment ไม่สามารถเขียนไฟล์ได้
  if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
    console.log('🔥 Running in serverless environment, cannot save local files');
    return `/media/${filename}`;
  }

  try {
    const mediaDir = path.resolve(dirname, '../../public/media');
    
    // สร้าง directory หากไม่มี (เฉพาะ development)
    if (!fs.existsSync(mediaDir)) {
      fs.mkdirSync(mediaDir, { recursive: true });
    }
    
    const localPath = path.join(mediaDir, filename);
    fs.writeFileSync(localPath, buffer);
    
    console.log('🔥 File saved locally:', localPath);
    return `/media/${filename}`;
  } catch (error) {
    console.error('🔥 Error saving file locally:', error);
    // แม้จะ error ก็ return path ไปก่อน
    return `/media/${filename}`;
  }
}

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: adminGroups?.settings,
    defaultColumns: ['filename', 'alt','updatedAt'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
    {
      name: 'r2Key',
      type: 'text',
      admin: {
        readOnly: true,
        hidden: true,
      },
    },
    {
      name: 'duration',
      type: 'number',
      admin: {
        readOnly: true,
        description: 'Video duration in seconds',
      },
    },
    {
      name: 'originalMimeType',
      type: 'text',
      admin: {
        readOnly: true,
        hidden: true,
      },
    },
    {
      name: 'processingStatus',
      type: 'select',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Processing', value: 'processing' },
        { label: 'Complete', value: 'complete' },
        { label: 'Error', value: 'error' },
      ],
      defaultValue: 'complete',
      admin: {
        readOnly: true,
        description: 'Processing status for video files',
      },
    },
    {
      name: 'tempPath',
      type: 'text',
      admin: {
        readOnly: true,
        hidden: true,
        description: 'Temporary file path during processing',
      },
    },
  ],
  upload: {
    staticDir: path.resolve(dirname, '../../public/media'),
    focalPoint: true,
  },
  hooks: {
    beforeChange: [
      async ({ req, data, operation }) => {
        console.log('🔥 beforeChange hook running, operation:', operation);
        console.log('🔥 Has files:', req.file ? 'yes' : 'no');
        
        if (req.file) {
          try {
            console.log('🔥 Processing uploaded file:', req.file.name);
            console.log('🔥 File mimetype:', req.file.mimetype);
            console.log('🔥 File size:', req.file.data?.length || 'unknown');
            
            const uploadedFile = req.file;
            const fileBuffer = uploadedFile.data;
            const originalMimeType = uploadedFile.mimetype || 'application/octet-stream';
            
            console.log('🔥 Original file MIME type:', originalMimeType);
            console.log('🔥 Is image?', isImageFile(originalMimeType));
            console.log('🔥 Is video?', isVideoFile(originalMimeType));
            console.log('🔥 Should skip conversion?', shouldSkipConversion(originalMimeType));
            console.log('🔥 Needs image conversion?', needsImageConversion(originalMimeType));
            console.log('🔥 Needs video conversion?', needsVideoConversion(originalMimeType));
            
            // ตรวจสอบความพร้อมของ buffer
            if (!fileBuffer || fileBuffer.length === 0) {
              console.error('🔥 Invalid file buffer');
              return data;
            }
            
            const originalFilename = path.parse(uploadedFile.name);
            const timestamp = Date.now();
            
            // ตรวจสอบว่าควร skip การแปลงหรือไม่
            if (shouldSkipConversion(originalMimeType)) {
              console.log('🔥 File type should not be converted - uploading original to R2...');
              
              const filename = `${originalFilename.name}-${timestamp}${originalFilename.ext}`;
              const r2Key = generateR2Key(uploadedFile.name, 'media', originalFilename.ext.replace('.', ''));
              
              const r2Url = await uploadToR2(fileBuffer, r2Key, originalMimeType);
              console.log('🔥 Original file uploaded to R2:', r2Url);
              
              const localUrl = `/media/${path.basename(r2Key)}`;
              
              // ถ้าเป็นรูปภาพให้พยายามดึง metadata
              let metadata: any = {};
              if (isImageFile(originalMimeType)) {
                try {
                  if (originalMimeType !== 'image/svg+xml') {
                    metadata = await sharp(fileBuffer).metadata();
                  }
                } catch (sharpError) {
                  console.log('🔥 Cannot read image metadata, skipping...');
                }
              }
              
              const updatedData = {
                ...data,
                r2Key,
                filename: filename,
                filesize: fileBuffer.length,
                mimeType: originalMimeType,
                originalMimeType,
                width: metadata.width,
                height: metadata.height,
                url: localUrl,
              };
              
              console.log('🔥 Original file upload completed');
              return updatedData;
            }
            
            if (isImageFile(originalMimeType)) {
              
              if (needsImageConversion(originalMimeType)) {
                console.log('🔥 Processing IMAGE - converting to WebP and uploading to R2...');
                
                const metadata = await sharp(fileBuffer).metadata();
                console.log('🔥 Original image metadata:', metadata);
                
                const mainWebpFilename = `${originalFilename.name}-${timestamp}.webp`;
                const r2Key = generateR2Key(uploadedFile.name, 'media', 'webp');
                
                // แปลงเป็น WebP
                const webpBuffer = await sharp(fileBuffer)
                  .webp({ quality: 85 })
                  .toBuffer();
                  
                console.log('🔥 Converted to WebP, size:', webpBuffer.length);
                
                // อัปโหลดไปยัง R2
                const r2Url = await uploadToR2(webpBuffer, r2Key, 'image/webp');
                
                console.log('🔥 Image uploaded to R2:', r2Url);
                
                const localUrl = `/media/${path.basename(r2Key)}`;
                
                const updatedData = {
                  ...data,
                  r2Key,
                  filename: mainWebpFilename,
                  filesize: webpBuffer.length,
                  mimeType: 'image/webp',
                  originalMimeType,
                  width: metadata.width,
                  height: metadata.height,
                  url: localUrl,
                };
                
                console.log('🔥 Image processing completed successfully');
                return updatedData;
              } else {
                console.log('🔥 Image already WebP - uploading original to R2...');
                
                let metadata: any = {};
                try {
                  metadata = await sharp(fileBuffer).metadata();
                } catch (sharpError) {
                  console.log('🔥 Cannot read image metadata with Sharp, skipping...');
                }
                
                const filename = `${originalFilename.name}-${timestamp}${originalFilename.ext}`;
                const r2Key = generateR2Key(uploadedFile.name, 'media', originalFilename.ext.replace('.', ''));
                
                const r2Url = await uploadToR2(fileBuffer, r2Key, originalMimeType);
                console.log('🔥 WebP image uploaded to R2:', r2Url);
                
                const localUrl = `/media/${path.basename(r2Key)}`;
                
                const updatedData = {
                  ...data,
                  r2Key,
                  filename: filename,
                  filesize: fileBuffer.length,
                  mimeType: originalMimeType,
                  originalMimeType,
                  width: metadata.width,
                  height: metadata.height,
                  url: localUrl,
                };
                
                console.log('🔥 WebP image upload completed');
                return updatedData;
              }
              
            } else if (isVideoFile(originalMimeType)) {
              
              if (needsVideoConversion(originalMimeType)) {
                console.log('🔥 Processing VIDEO - checking FFmpeg availability...');
                
                if (await isSystemFFmpegAvailable()) {
                  console.log('🔥 Converting video to WebM...');
                  
                  // Get video metadata
                  const metadata = await getVideoMetadata(fileBuffer, uploadedFile.name);
                  console.log('🔥 Original video metadata:', metadata);
                  
                  // Convert to WebM
                  const webmBuffer = await convertVideoToWebM(fileBuffer, uploadedFile.name);
                  
                  const videoFilename = `${originalFilename.name}-${timestamp}.webm`;
                  const r2Key = generateR2Key(uploadedFile.name, 'media', 'webm');
                  
                  // อัปโหลดไปยัง R2
                  const r2Url = await uploadToR2(webmBuffer, r2Key, 'video/webm');
                  
                  console.log('🔥 Video uploaded to R2:', r2Url);
                  
                  const localUrl = `/media/${path.basename(r2Key)}`;
                  
                  const updatedData = {
                    ...data,
                    r2Key,
                    filename: videoFilename,
                    filesize: webmBuffer.length,
                    mimeType: 'video/webm',
                    originalMimeType,
                    width: metadata.width,
                    height: metadata.height,
                    duration: metadata.duration,
                    url: localUrl,
                  };
                  
                  console.log('🔥 Video processing completed successfully');
                  return updatedData;
                } else {
                  console.log('🔥 FFmpeg not available, uploading original video to R2...');
                  
                  const videoFilename = `${originalFilename.name}-${timestamp}${originalFilename.ext}`;
                  const r2Key = generateR2Key(uploadedFile.name, 'media', originalFilename.ext.replace('.', ''));
                  
                  const r2Url = await uploadToR2(fileBuffer, r2Key, originalMimeType);
                  
                  console.log('🔥 Original video uploaded to R2:', r2Url);
                  
                  const localUrl = `/media/${path.basename(r2Key)}`;
                  
                  const updatedData = {
                    ...data,
                    r2Key,
                    filename: videoFilename,
                    filesize: fileBuffer.length,
                    mimeType: originalMimeType,
                    originalMimeType,
                    url: localUrl,
                  };
                  
                  console.log('🔥 Original video upload completed');
                  return updatedData;
                }
              } else {
                console.log('🔥 Video already WebM - uploading original to R2...');
                
                const videoFilename = `${originalFilename.name}-${timestamp}${originalFilename.ext}`;
                const r2Key = generateR2Key(uploadedFile.name, 'media', originalFilename.ext.replace('.', ''));
                
                const r2Url = await uploadToR2(fileBuffer, r2Key, originalMimeType);
                console.log('🔥 WebM video uploaded to R2:', r2Url);
                
                const localUrl = `/media/${path.basename(r2Key)}`;
                
                const updatedData = {
                  ...data,
                  r2Key,
                  filename: videoFilename,
                  filesize: fileBuffer.length,
                  mimeType: originalMimeType,
                  originalMimeType,
                  url: localUrl,
                };
                
                console.log('🔥 WebM video upload completed');
                return updatedData;
              }
              
            } else {
              console.log('🔥 Other file type, uploading original to R2...');
              
              const filename = `${originalFilename.name}-${timestamp}${originalFilename.ext}`;
              const r2Key = generateR2Key(uploadedFile.name, 'media', originalFilename.ext.replace('.', ''));
              
              const r2Url = await uploadToR2(fileBuffer, r2Key, originalMimeType);
              
              console.log('🔥 File uploaded to R2:', r2Url);
              
              const localUrl = `/media/${path.basename(r2Key)}`;
              
              const updatedData = {
                ...data,
                r2Key,
                filename: filename,
                filesize: fileBuffer.length,
                mimeType: originalMimeType,
                originalMimeType,
                url: localUrl,
              };
              
              console.log('🔥 File upload completed');
              return updatedData;
            }
          } catch (error) {
            console.error('🔥 Error processing file:', error);
            console.error('🔥 Error stack:', error instanceof Error ? error.stack : 'No stack available');
            
            // Fallback: บันทึกไฟล์ต้นฉบับ
            try {
              const uploadedFile = req.file;
              const fileBuffer = uploadedFile.data;
              const originalFilename = path.parse(uploadedFile.name);
              const timestamp = Date.now();
              const filename = `${originalFilename.name}-${timestamp}${originalFilename.ext}`;
              const r2Key = generateR2Key(uploadedFile.name, 'media', originalFilename.ext.replace('.', ''));
              
              const r2Url = await uploadToR2(fileBuffer, r2Key, uploadedFile.mimetype);
              const localUrl = `/media/${path.basename(r2Key)}`;
              
              return {
                ...data,
                r2Key,
                filename: filename,
                filesize: fileBuffer.length,
                mimeType: uploadedFile.mimetype,
                url: localUrl,
              };
            } catch (fallbackError) {
              console.error('🔥 Fallback upload also failed:', fallbackError);
              return data;
            }
          }
        }
        
        console.log('🔥 No file found to process, returning original data');
        return data;
      },
    ],

    afterDelete: [
      async ({ doc }) => {
        console.log('🔥 afterDelete hook running for media:', doc.id);
        
        try {
          // ลบไฟล์จาก R2 
          if (doc.r2Key) {
            await deleteFromR2(doc.r2Key);
            console.log('🔥 R2 file deleted successfully');
          } else if (doc.url) {
            const key = extractR2KeyFromUrl(doc.url);
            if (key) {
              await deleteFromR2(key);
              console.log('🔥 R2 file deleted successfully (from URL)');
            }
          }
          
          // ลบไฟล์ local เฉพาะ development environment
          if (!process.env.VERCEL && process.env.NODE_ENV !== 'production') {
            if (doc.url && doc.url.startsWith('/media/')) {
              const localPath = path.resolve(dirname, `../../public${doc.url}`);
              if (fs.existsSync(localPath)) {
                fs.unlinkSync(localPath);
                console.log('🔥 Local file deleted successfully');
              }
            }
          }
        } catch (error) {
          console.error('🔥 Error deleting files:', error);
          // ไม่ throw error เพื่อไม่ให้หยุดการทำงาน
        }
      },
    ],

    afterRead: [
      ({ doc }) => {
        if (doc.url && doc.url.startsWith('https://')) {
          return doc;
        }
        
        if (doc.r2Key) {
          const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || process.env.S3_PUBLIC_URL;
          if (publicUrl) {
            doc.url = `${publicUrl}/${doc.r2Key}`;
          }
        }
        
        return doc;
      },
    ],
  },
}

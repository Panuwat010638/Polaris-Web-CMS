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

// Helper function to upload to R2
async function uploadToR2(buffer: Buffer, key: string, contentType: string = 'image/webp'): Promise<string> {
  const bucketName = process.env.S3_BUCKET || process.env.CLOUDFLARE_R2_BUCKET || ''
  
  if (!bucketName) {
    throw new Error('R2 bucket name not configured')
  }

  try {
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: buffer,
      ContentType: contentType,
      // Optional: Set cache control for better performance
      CacheControl: 'public, max-age=31536000', // 1 year
    })

    await s3Client.send(command)
    
    // Return the public URL
    const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || process.env.S3_PUBLIC_URL
    return publicUrl ? `${publicUrl}/${key}` : `${process.env.S3_ENDPOINT}/${bucketName}/${key}`
  } catch (error) {
    console.error('Error uploading to R2:', error)
    throw error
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
      //required: true,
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
    // เพิ่มฟิลด์สำหรับเก็บ URLs จาก Cloudflare R2
    {
      name: 'r2Urls',
      type: 'json',
      admin: {
        readOnly: true,
        hidden: true, // ซ่อนจากหน้า admin UI
      },
    },
    // เก็บข้อมูล R2 metadata
    {
      name: 'r2Key',
      type: 'text',
      admin: {
        readOnly: true,
        hidden: true,
      },
    },
  ],
  upload: {
    // Upload to the public/media directory in Next.js making them publicly accessible even outside of Payload
    staticDir: path.resolve(dirname, '../../public/media'),
    adminThumbnail: ({ doc }: { doc: any }) => {
      // ใช้ thumbnail จาก r2Urls หรือ url หลัก
      if (doc.r2Urls && doc.r2Urls.thumbnail) {
        return doc.r2Urls.thumbnail;
      }
      return doc.url || doc.r2Urls?.original;
    },
    focalPoint: true,
    // กำหนดขนาดไฟล์สูงสุด 40MB

    // เราจะยังคงใช้ imageSizes เดิมสำหรับ processing แต่จะส่งไปที่ Cloudflare R2 แทน
    imageSizes: [
      {
        name: 'thumbnail',
        width: 300,
      },
      {
        name: 'square',
        width: 500,
        height: 500,
      },
      {
        name: 'small',
        width: 600,
      },
      {
        name: 'medium',
        width: 900,
      },
      {
        name: 'large',
        width: 1400,
      },
      {
        name: 'xlarge',
        width: 1920,
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
      },
    ],
  },
  hooks: {
    beforeChange: [
      async ({ req, data, operation }) => {
        console.log('beforeChange hook running, operation:', operation);
        console.log('Has files:', req.file ? 'yes' : 'no');
        
        if (req.file) {
          try {
            console.log('Processing uploaded file:', req.file.name);
            const uploadedFile = req.file;
            const fileBuffer = uploadedFile.data;
            
            const metadata = await sharp(fileBuffer).metadata();
            console.log('Original image metadata:', metadata);
            
            const r2Urls: Record<string, string> = {};
            
            const originalFilename = path.parse(uploadedFile.name);
            const timestamp = Date.now();
            const mainWebpFilename = `${originalFilename.name}-${timestamp}.webp`;
            const r2Key = generateR2Key(uploadedFile.name);
            
            console.log('Converting to WebP and uploading to Cloudflare R2...');
            
            // อัปโหลดไฟล์ต้นฉบับเป็น WebP
            const originalWebpBuffer = await sharp(fileBuffer)
              .webp({ quality: 85 })
              .toBuffer();
              
            const originalUrl = await uploadToR2(originalWebpBuffer, r2Key, 'image/webp');
            
            console.log('Original image uploaded to R2:', originalUrl);
            r2Urls.original = originalUrl;
            
            // ใช้ imageSizes จาก collection config
            const imageSizes = [
              { name: 'thumbnail', width: 300 },
              { name: 'square', width: 500, height: 500 },
              { name: 'small', width: 600 },
              { name: 'medium', width: 900 },
              { name: 'large', width: 1400 },
              { name: 'xlarge', width: 1920 },
              { name: 'og', width: 1200, height: 630, crop: 'center' },
            ];
            
            console.log(`Processing ${imageSizes.length} image sizes`);
            
            // สร้างรูปแต่ละขนาดเป็น WebP
            for (const size of imageSizes) {
              try {
                console.log(`Processing size: ${size.name} (${size.width}x${size.height || 'auto'})`);
                
                // กำหนดตัวเลือกการ resize
                const resizeOptions: any = {};
                
                if (size.width) resizeOptions.width = size.width;
                if (size.height) resizeOptions.height = size.height;
                
                // กำหนดวิธีการ crop
                if (size.crop === 'center') {
                  resizeOptions.fit = sharp.fit.cover;
                  resizeOptions.position = 'center';
                } else {
                  resizeOptions.fit = sharp.fit.inside;
                  resizeOptions.withoutEnlargement = true; // ป้องกันการขยายรูปให้ใหญ่กว่าต้นฉบับ
                }
                
                // สร้างรูปขนาดใหม่เป็น WebP
                const resizedBuffer = await sharp(fileBuffer)
                  .resize(resizeOptions)
                  .webp({ quality: 85 })
                  .toBuffer();
                
                // สร้าง R2 key สำหรับขนาดนี้
                const sizeKey = generateR2Key(`${originalFilename.name}-${size.name}`, 'media');
                
                // อัปโหลดไปยัง Cloudflare R2
                const sizeUrl = await uploadToR2(resizedBuffer, sizeKey, 'image/webp');
                
                console.log(`Size ${size.name} uploaded to R2:`, sizeUrl);
                
                // เก็บ URL
                r2Urls[size.name] = sizeUrl;
              } catch (err) {
                console.error(`Error processing ${size.name} size:`, err);
              }
            }
            
            console.log('All sizes processed successfully');
            console.log('R2 URLs:', r2Urls);
            
            // อัปเดตข้อมูลด้วยข้อมูล WebP
            const updatedData = {
              ...data,
              r2Urls,
              r2Key,
              // อัปเดตข้อมูลหลักเป็น WebP
              filename: mainWebpFilename,
              filesize: originalWebpBuffer.length,
              mimeType: 'image/webp',
              width: metadata.width,
              height: metadata.height,
              url: originalUrl, // ใช้ URL original จาก r2Urls โดยตรง
            };
            
            console.log('Updated data keys:', Object.keys(updatedData));
            return updatedData;
          } catch (error) {
            console.error('Error processing image to WebP:', error);
            // หากเกิดข้อผิดพลาด ให้คืนค่าข้อมูลเดิม
            return data;
          }
        }
        
        console.log('No file found to process, returning original data');
        return data;
      },
    ],

    afterDelete: [
      async ({ doc }) => {
        console.log('afterDelete hook running for media:', doc.id);
        
        try {
          // ลบไฟล์หลักจาก R2
          if (doc.r2Key) {
            await deleteFromR2(doc.r2Key);
          } else if (doc.url) {
            // Fallback: พยายามดึง key จาก URL
            const key = extractR2KeyFromUrl(doc.url);
            if (key) {
              await deleteFromR2(key);
            }
          }
          
          // ลบไฟล์ขนาดต่างๆ จาก R2
          if (doc.r2Urls) {
            const deletePromises = Object.entries(doc.r2Urls as Record<string, string>).map(
              async ([sizeName, url]) => {
                const key = extractR2KeyFromUrl(url);
                if (key) {
                  return deleteFromR2(key);
                }
                return false;
              }
            );
            
            await Promise.all(deletePromises);
            console.log('All R2 files deleted successfully');
          }
        } catch (error) {
          console.error('Error deleting files from R2:', error);
        }
      },
    ],

    afterRead: [
      ({ doc }) => {
        // ใช้ r2Urls.original เป็น url หลักโดยตรง
        if (doc.r2Urls && doc.r2Urls.original) {
          doc.url = doc.r2Urls.original;
        }
        
        // เก็บข้อมูล sizes เฉพาะที่จำเป็นสำหรับ admin thumbnail
        if (doc.r2Urls) {
          doc.sizes = {
            thumbnail: {
              url: doc.r2Urls.thumbnail || doc.r2Urls.original,
              r2Url: doc.r2Urls.thumbnail || doc.r2Urls.original
            }
          };
        }
        
        // เพิ่ม thumbnailURL สำหรับ PayloadCMS admin
        if (doc.r2Urls && doc.r2Urls.thumbnail) {
          doc.thumbnailURL = doc.r2Urls.thumbnail;
        }
        
        return doc;
      },
    ],
  },
}
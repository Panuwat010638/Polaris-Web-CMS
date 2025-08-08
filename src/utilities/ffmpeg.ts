import { execSync } from 'child_process'
import path from 'path'

let ffmpegPath: string | null = null

// Initialize FFmpeg path
async function initFFmpeg() {
  try {
    // For production, try to find the correct path
    if (process.env.NODE_ENV === 'production') {
      // In production, use a fixed path or environment variable
      ffmpegPath = process.env.FFMPEG_PATH || 'ffmpeg'
    } else {
      // In development, use the node_modules path directly
      const projectRoot = process.cwd()
      const ffmpegNodeModulesPath = path.join(projectRoot, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe')
      
      // Check if the file exists
      const fs = await import('fs')
      if (fs.existsSync(ffmpegNodeModulesPath)) {
        ffmpegPath = ffmpegNodeModulesPath
        console.log('🔥 Using FFmpeg from node_modules:', ffmpegPath)
      } else {
        // Try the old way as fallback
        try {
          const ffmpegStatic = await import('ffmpeg-static')
          ffmpegPath = ffmpegStatic.default
          console.log('🔥 Using FFmpeg from ffmpeg-static import:', ffmpegPath)
        } catch (_error) {
          console.log('🔥 Fallback to system FFmpeg')
          ffmpegPath = 'ffmpeg'
        }
      }
    }
  } catch (_error) {
    console.log('🔥 FFmpeg initialization failed, using system FFmpeg')
    ffmpegPath = 'ffmpeg'
  }
}

export async function getFFmpegPath(): Promise<string> {
  if (!ffmpegPath) {
    await initFFmpeg()
  }
  return ffmpegPath || 'ffmpeg'
}

export async function isFFmpegAvailable(): Promise<boolean> {
  try {
    const path = await getFFmpegPath()
    console.log('🔥 Testing FFmpeg path:', path)
    
    // Fix the path if it's in vendor-chunks (Next.js issue)
    let correctedPath = path
    if (path.includes('.next') && path.includes('vendor-chunks')) {
      const projectRoot = process.cwd()
      const pathModule = await import('path')
      correctedPath = pathModule.join(projectRoot, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe')
      console.log('🔥 Corrected FFmpeg path:', correctedPath)
    }
    
    const result = execSync(`"${correctedPath}" -version`, { stdio: 'pipe', encoding: 'utf8' })
    console.log('🔥 FFmpeg version:', result.split('\n')[0])
    return true
  } catch (error) {
    console.log('🔥 FFmpeg check failed:', error instanceof Error ? error.message : String(error))
    return false
  }
}

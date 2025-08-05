const { execSync } = require('child_process')

// Test ffmpeg-static
try {
  const ffmpeg = require('ffmpeg-static')
  console.log('FFmpeg path:', ffmpeg)
  
  if (ffmpeg) {
    const result = execSync(`"${ffmpeg}" -version`, { encoding: 'utf8', stdio: 'pipe' })
    console.log('✅ FFmpeg works!')
    console.log('Version info:', result.split('\n')[0])
  } else {
    console.log('❌ FFmpeg path is null')
  }
} catch (error) {
  console.log('❌ FFmpeg test failed:', error.message)
}

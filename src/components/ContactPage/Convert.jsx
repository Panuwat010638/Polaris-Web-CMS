



export default function ConvertGoogleMapIframe({ src, className = '' }) {
    const extractSrcFromIframe = (iframeString) => {
        const match = iframeString.match(/src="([^"]+)"/);
        return match ? match[1] : '';
      };
    
      // ตรวจสอบว่า src เป็น string ของ iframe หรือไม่
      const isSrcIframe = typeof src === 'string' && src.trim().startsWith('<iframe');
      
      // ถ้าเป็น iframe string ให้แยก URL ออกมา
      const actualSrc = isSrcIframe ? extractSrcFromIframe(src) : src;
  return (
    <iframe
      className={`flex justify-center items-center  ${className}`}
      src={actualSrc}
      width="100%"
      height="100%"
      
      sandbox="allow-scripts allow-same-origin"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  )
}

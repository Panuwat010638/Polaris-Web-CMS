'use client'
import Media from '../Media/Media'
import { Image } from '@heroui/react'
import pgif1 from '../../../public/assets/Images/Home/pgif1.gif'
import pgif2 from '../../../public/assets/Images/Home/pgif2.gif'
import Link from 'next/link'

export default function HomePageSec05({ data }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 py-[44px] sm:py-[80px] lg:py-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center relative">
          {/* Content */}
          <div className="flex flex-col items-center justify-center w-full sm:w-[592px] lg:w-full gap-10 lg:gap-14 relative">
            <div className="flex justify-start items-center w-fit h-full absolute top-0 left-0 z-1">
              <b
                className=" hidden
              text-[96px] font-semibold  text-transparent 
              bg-clip-text bg-gradient-to-r from-[#D0D0D0] to-[#000000] rotate-90 lg:rotate-[270deg]"
              >
                {data?.textTry}
              </b>
              <svg
                width="94"
                height="668"
                viewBox="0 0 94 668"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M73 645.585L2.92 667.953L2.92 653.841L63.592 635.313L61.672 639.345L61.672 628.977L63.592 633.105L2.92 616.017L2.92 602.385L73 623.121L73 645.585ZM73 591.451L20.872 591.451L20.872 578.107L73 578.107L73 591.451ZM30.856 598.747L20.872 598.747L20.872 578.107L30.856 578.107L30.856 598.747ZM14.632 586.555C14.632 589.179 13.96 591.131 12.616 592.411C11.208 593.627 9.47999 594.235 7.43199 594.235C5.256 594.235 3.496 593.627 2.15199 592.411C0.807991 591.131 0.13599 589.179 0.13599 586.555C0.13599 583.931 0.807991 582.011 2.15199 580.795C3.49599 579.579 5.25599 578.971 7.43199 578.971C9.47999 578.971 11.208 579.579 12.616 580.795C13.96 582.011 14.632 583.931 14.632 586.555ZM73 562.728L20.872 562.728L20.872 552.168L42.952 552.168L42.952 552.456C35.464 552.456 29.8 550.856 25.96 547.656C22.12 544.456 20.2 539.752 20.2 533.544L20.2 531.624L31.816 531.624L31.816 535.272C31.816 539.752 33.032 543.24 35.464 545.736C37.832 548.168 41.288 549.384 45.832 549.384L73 549.384L73 562.728ZM73.672 498.916C73.672 503.716 73.064 507.684 71.848 510.82C70.568 513.892 68.456 516.196 65.512 517.732C62.504 519.268 58.472 520.036 53.416 520.036L6.18399 519.94L6.18399 507.46L54.28 507.556C56.84 507.556 58.824 506.884 60.232 505.54C61.576 504.132 62.248 502.148 62.248 499.588L62.248 491.428L73.672 491.428L73.672 498.916ZM30.664 528.292L20.872 528.292L20.872 491.428L30.664 491.428L30.664 528.292ZM74.632 462.468C74.632 468.484 72.648 473.156 68.68 476.484C64.712 479.748 58.824 481.38 51.016 481.38L20.776 481.38L20.776 468.036L52.168 468.036C55.368 468.036 57.928 467.14 59.848 465.348C61.704 463.556 62.632 461.124 62.632 458.052C62.632 454.98 61.64 452.484 59.656 450.564C57.672 448.58 54.984 447.588 51.592 447.588L20.776 447.588L20.776 434.244L73 434.244L73 444.804L50.824 444.804L50.824 443.748C56.072 443.748 60.456 444.42 63.976 445.764C67.496 447.108 70.152 449.124 71.944 451.812C73.736 454.5 74.632 457.86 74.632 461.892L74.632 462.468ZM73 387.332L57.544 387.332L57.544 389.54L40.36 389.54C37.352 389.54 35.112 390.276 33.64 391.748C32.168 393.22 31.432 395.492 31.432 398.564C31.432 400.164 31.464 402.084 31.528 404.324C31.592 406.564 31.688 408.836 31.816 411.14C31.88 413.38 31.976 415.396 32.104 417.188L20.776 417.188C20.648 415.716 20.52 414.052 20.392 412.196C20.264 410.34 20.2 408.452 20.2 406.532C20.136 404.548 20.104 402.692 20.104 400.964C20.104 395.588 20.808 391.14 22.216 387.62C23.624 384.036 25.832 381.348 28.84 379.556C31.848 377.7 35.784 376.772 40.648 376.772L73 376.772L73 387.332ZM74.344 404.132C74.344 407.908 73.672 411.236 72.328 414.116C70.984 416.932 69.064 419.14 66.568 420.74C64.072 422.276 61.064 423.044 57.544 423.044C53.704 423.044 50.568 422.116 48.136 420.26C45.704 418.34 43.88 415.684 42.664 412.292C41.448 408.836 40.84 404.804 40.84 400.196L40.84 388.1L48.808 388.1L48.808 400.388C48.808 403.46 49.576 405.828 51.112 407.492C52.584 409.092 54.504 409.892 56.872 409.892C59.24 409.892 61.16 409.092 62.632 407.492C64.104 405.828 64.84 403.46 64.84 400.388C64.84 398.532 64.52 396.836 63.88 395.3C63.176 393.7 62.024 392.388 60.424 391.364C58.76 390.276 56.52 389.668 53.704 389.54L57.448 386.276C61.096 386.596 64.168 387.492 66.664 388.964C69.16 390.372 71.08 392.356 72.424 394.916C73.704 397.412 74.344 400.484 74.344 404.132ZM73 361.806L2.91998 361.806L2.91998 348.462L73 348.462L73 361.806ZM12.904 368.334L2.91998 368.334L2.91998 348.462L12.904 348.462L12.904 368.334ZM73 297.63L13 297.63L13 283.998L73 283.998L73 297.63ZM14.92 317.886L2.91998 317.886L2.91998 263.742L14.92 263.742L14.92 317.886ZM73 257.01L20.872 257.01L20.872 246.45L42.952 246.45L42.952 246.738C35.464 246.738 29.8 245.138 25.96 241.938C22.12 238.738 20.2 234.034 20.2 227.826L20.2 225.906L31.816 225.906L31.816 229.554C31.816 234.034 33.032 237.522 35.464 240.018C37.832 242.45 41.288 243.666 45.832 243.666L73 243.666L73 257.01ZM93.544 216.921L82.12 216.921L82.12 207.129C82.12 205.273 81.864 203.737 81.352 202.521C80.904 201.241 80.136 200.185 79.048 199.353C78.024 198.521 76.584 197.881 74.728 197.433L20.872 183.417L20.872 170.649L77.608 186.105C81.512 187.129 84.616 188.569 86.92 190.425C89.288 192.281 90.984 194.681 92.008 197.625C93.032 200.505 93.544 204.089 93.544 208.377L93.544 216.921ZM71.848 200.697L61.288 200.697L61.288 189.561L71.848 189.561L71.848 200.697ZM71.848 205.209L20.872 222.105L20.872 208.665L71.848 192.633L71.848 205.209ZM51.88 165.198L40.168 165.198L40.168 126.318L51.88 126.318L51.88 165.198ZM74.824 88.7975C74.824 93.4055 74.088 97.4695 72.616 100.989C71.144 104.509 69.16 107.485 66.664 109.917C64.104 112.349 61.224 114.205 58.024 115.485C54.824 116.701 51.496 117.309 48.04 117.309L46.024 117.309C42.44 117.309 39.048 116.669 35.848 115.389C32.584 114.045 29.704 112.157 27.208 109.725C24.648 107.229 22.664 104.221 21.256 100.701C19.784 97.1815 19.048 93.2135 19.048 88.7975C19.048 84.3815 19.784 80.4135 21.256 76.8935C22.664 73.3735 24.648 70.3975 27.208 67.9655C29.704 65.4695 32.584 63.5815 35.848 62.3015C39.048 61.0215 42.44 60.3815 46.024 60.3815L48.04 60.3815C51.496 60.3815 54.824 61.0215 58.024 62.3015C61.224 63.5175 64.104 65.3415 66.664 67.7735C69.16 70.2055 71.144 73.1815 72.616 76.7015C74.088 80.2215 74.824 84.2535 74.824 88.7975ZM63.4 88.7975C63.4 85.5335 62.696 82.7815 61.288 80.5415C59.816 78.3015 57.864 76.6055 55.432 75.4535C52.936 74.3015 50.12 73.7255 46.984 73.7255C43.784 73.7255 40.968 74.3335 38.536 75.5495C36.04 76.7015 34.088 78.4295 32.68 80.7335C31.208 82.9735 30.472 85.6615 30.472 88.7975C30.472 91.9335 31.208 94.6535 32.68 96.9575C34.088 99.1975 36.04 100.925 38.536 102.141C40.968 103.357 43.784 103.965 46.984 103.965C50.12 103.965 52.936 103.389 55.432 102.237C57.864 101.021 59.816 99.2935 61.288 97.0535C62.696 94.8135 63.4 92.0615 63.4 88.7975ZM73 48.6972L20.872 48.6972L20.872 38.1372L43.24 38.1372L43.24 39.0972C37.928 39.0972 33.512 38.3932 29.992 36.9852C26.408 35.5772 23.72 33.4972 21.928 30.7452C20.136 27.9292 19.24 24.4412 19.24 20.2812L19.24 19.7052C19.24 13.4972 21.256 8.79325 25.288 5.59325C29.256 2.39325 35.208 0.793245 43.144 0.793245L73 0.793244L73 14.1372L41.992 14.1372C38.792 14.1372 36.2 15.0652 34.216 16.9212C32.232 18.7132 31.24 21.2092 31.24 24.4092C31.24 27.6732 32.264 30.3292 34.312 32.3772C36.296 34.3612 38.984 35.3532 42.376 35.3532L73 35.3532L73 48.6972Z"
                  fill="url(#paint0_linear_228_513)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_228_513"
                    x1="40"
                    y1="-6"
                    x2="40"
                    y2="670"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop />
                    <stop offset="1" stop-color="#D0D0D0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            {/* Header */}
            <div className="flex flex-col items-center w-full gap-3">
              {/* Top */}
              <h2 className="text-[40px] lg:text-[48px] text-black font-montserrat font-bold text-center whitespace-pre-line leading-[110%]">
                {data?.headerTry}
              </h2>
              {/* Bottom */}
              <p className="text-[16px] text-black font-normal leading-[125%] text-center">
                {data?.detailTry}
              </p>
            </div>

            {/* Content */}
            <div className="flex flex-col items-end justify-center w-full gap-8 lg:gap-10">
              {/* Top */}
              <div className="flex items-center justify-between w-full lg:w-[880px] lg:gap-[72px] relative z-10">
                <Media
                  src={data?.ContentTryTop?.image}
                  mute={true}
                  mainClassname={
                    'flex justify-center items-center w-full lg:w-[175px] h-full overflow-hidden'
                  }
                  videoClassname={'w-full h-full object-cover'}
                  imageClassname={'w-full h-full object-contain object-center'}
                  heroUiClassname={'w-full h-full object-contain object-center'}
                />
                <svg
                  width="78"
                  height="71"
                  viewBox="0 0 78 71"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 36L62 36"
                    stroke="black"
                    stroke-width="9"
                    stroke-linecap="square"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M44 7L73 35.5L44 64"
                    stroke="black"
                    stroke-width="9"
                    stroke-linecap="square"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="flex justify-center items-center w-screen sm:w-full lg:w-[calc(100%-325px)] h-full lg:h-[250px] ">
                  <Image
                    quality={100}
                    className="object-contain lg:object-cover object-top w-full h-full"
                    classNames={{ wrapper: 'object-contain lg:object-cover w-full h-full' }}
                    radius="none"
                    src={pgif1?.src}
                    alt={'Polaris Ink : Image Gif p01'}
                    title={'Polaris Ink : Image Gif p01'}
                    width="100%"
                    height="100%"
                  />
                </div>
              </div>
              {/* Bottom */}
              <div className="flex items-center justify-between w-full lg:w-[880px] lg:gap-[72px] relative z-10">
                <Media
                  src={data?.ContentTryBottom?.image}
                  mute={true}
                  mainClassname={
                    'flex justify-center items-center w-full lg:w-[175px] h-full overflow-hidden'
                  }
                  videoClassname={'w-full h-full object-cover'}
                  imageClassname={'w-full h-full object-contain object-center'}
                  heroUiClassname={'w-full h-full object-contain object-center'}
                />
                <svg
                  width="78"
                  height="71"
                  viewBox="0 0 78 71"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 36L62 36"
                    stroke="black"
                    stroke-width="9"
                    stroke-linecap="square"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M44 7L73 35.5L44 64"
                    stroke="black"
                    stroke-width="9"
                    stroke-linecap="square"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="flex justify-center items-center w-screen sm:w-full lg:w-[calc(100%-325px)] h-full lg:h-[250px]">
                  <Image
                    quality={100}
                    className="object-contain lg:object-cover object-top w-full h-full"
                    classNames={{ wrapper: 'object-contain lg:object-cover w-full h-full' }}
                    radius="none"
                    src={pgif2?.src}
                    alt={'Polaris Ink : Image Gif p02'}
                    title={'Polaris Ink : Image Gif p02'}
                    width="100%"
                    height="100%"
                  />
                </div>
              </div>
            </div>
            {/* Button */}
            <div className="flex justify-center">
              <Link
                href={data?.TryButton?.url}
                className="flex justify-center items-center px-6 lg:px-8 gap-1 h-[40px] border-[1px] border-black rounded-full text-[14px] font-normal text-[#1F0812] leading-[100%]"
              >
                {data?.TryButton?.title}
                <svg
                  width="28"
                  height="16"
                  viewBox="0 0 28 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.974853 8.9474L0.974854 6.99777L24.2129 6.99835L18.7152 1.50071L20.0943 0.121645L27.9457 7.97301L20.1002 15.8184L18.7154 14.4336L24.2071 8.94188L0.974853 8.9474Z"
                    fill="black"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

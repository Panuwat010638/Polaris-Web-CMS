'use client'
import Media from '../Media/Media'
import Link from 'next/link'
import { AnimateInView, StaggerContainer, StaggerItem } from '../animations'

export default function HomePageSec01({ data }) {
  return (
    <section className="bg-black">
      <div className="max-w-full mx-auto">
        <div className="flex flex-col justify-center items-center w-full h-full relative">
          <div className="flex justify-between items-center w-full h-full z-1 absolute top-0 left-0">
            <Media
              src={data?.mediaBanner}
              mute={true}
              mainClassname={'flex justify-center items-center w-full h-full overflow-hidden'}
              videoClassname={'w-full h-full object-cover'}
              imageClassname={'w-full h-full object-contain object-center'}
              heroUiClassname={'w-full h-full object-contain object-center'}
            />
          </div>
          <div className="flex justify-between items-center w-full h-full z-[5] absolute top-0 left-0 bg-black/60"></div>
          {/* Banner */}
          <div className="flex justify-center items-center w-full h-[500px] sm:h-[600px] lg:h-[860px]  relative">
            {/* Content */}
            <div className="flex flex-col justify-center items-center w-full sm:w-[592px] lg:w-full xl:w-[1280px] px-6 xl:px-12 gap-[80px] lg:gap-[120px] relative z-10">
              {/* Header */}
              <StaggerContainer 
                className="flex flex-col items-center justify-center w-full gap-8 lg:gap-9"
                delayChildren={0.2}
                staggerDelay={0.2}
              >
                <StaggerItem className="flex flex-col items-center justify-center w-full sm:gap-4">
                  <h2 className="font-montserrat text-[30px] sm:text-[56px] lg:text-[78px] text-white text-center font-normal leading-[100%] uppercase whitespace-pre-line sm:whitespace-normal">
                    {data?.HeaderBannerTop}
                  </h2>
                  <h2 className="font-montserrat text-[36px] xs:text-[40px] sm:text-[60px] lg:text-[80px] text-white text-center font-bold italic leading-[100%] uppercase">
                    {data?.HeaderBannerBottom}
                  </h2>
                </StaggerItem>
                <StaggerItem>
                  <p className="text-[14px] sm:text-[16px] text-white/80 font-normal leading-[120%] sm:leading-[150%] text-center whitespace-pre-line">
                    {data?.detailBanner}
                  </p>
                </StaggerItem>
              </StaggerContainer>
              
              {/* Button */}
              <AnimateInView 
                className="grid grid-cols-2 sm:flex justify-center items-center gap-2 sm:gap-6 w-full"
                delay={0.6}
                direction="up"
                distance={30}
              >
                {/* L */}
                <div className="flex justify-center w-full sm:w-auto">
                  <div className="flex justify-center items-center gra-bg p-[1px] rounded-full">
                    <Link
                    href={data?.ButtonBannerL?.url}
                    className="flex justify-center items-center px-6 lg:px-8 gap-1 h-[40px] gra-bg brightness-75 hover:brightness-105 transition-all duration-500 rounded-full text-[12px] sm:text-[14px] font-normal text-white leading-[100%]"
                  >
                    {data?.ButtonBannerL?.title}
                  </Link>
                  </div>
                  
                </div>
                {/* R */}
                <div className="flex justify-center w-full sm:w-auto">
                  <div className="flex justify-center items-center gra-bg p-[1px] rounded-full">
                    <Link
                      href={data?.ButtonBannerR?.url}
                      className="flex justify-center items-center px-6 lg:px-8 gap-1 h-[40px] gra-bg-black hover:gra-bg brightness-75 hover:brightness-105 transition-all duration-500 rounded-full text-[12px] sm:text-[14px] font-normal text-white leading-[100%]"
                    >
                      {data?.ButtonBannerR?.title}
                    </Link>
                  </div>
                </div>
              </AnimateInView>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'
import { Image } from '@heroui/react'
import Media from '../../Media/Media'
import { AnimateInView } from '../../animations'

export default function ServiceSlugPageSec02({ data }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[44px] lg:pb-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center gap-4">
          {/* Content */}
          <div className="flex flex-col justify-center w-full sm:w-[592px] lg:w-full gap-8 sm:gap-10 lg:gap-[100px] xl:gap-[120px]">
            {/* Top */}
            <AnimateInView 
              className="flex flex-col w-full gap-8 lg:gap-10"
              direction="up"
              delay={0.1}
              duration={0.8}
            >
              <div className="flex items-center w-full">
                {/* Number */}
                <div className="flex justify-center items-center lg:w-[120px]">
                  <span className="font-montserrat text-[64px] sm:text-[120px] lg:text-[200px] text-[#808080]/40 font-semibold leading-[110%]">
                    {data?.number}
                  </span>
                </div>
                {/* Title */}
                <h1 className="lg:relative lg:left-[-60px] lg:z-10 font-montserrat text-[24px] sm:text-[32px] lg:text-[40px] text-black font-semibold leading-[110%] whitespace-pre-line">
                  {data?.title}
                </h1>
              </div>
              <div className=" flex justify-center items-center w-full">
                <p className="font-montserrat text-[16px] sm:text-[24px] lg:text-[32px] text-black font-semibold leading-[110%] whitespace-pre-line text-center">
                  {data?.serviceTagline}
                </p>
              </div>
            </AnimateInView>
            
            {/* Bottom */}
            <div className="flex flex-col lg:flex-row justify-between items-center w-full gap-8 lg:gap-0">
              <AnimateInView 
                direction="left"
                delay={0.4}
                duration={0.8}
              >
                <Media
                  src={data?.mainDetail?.mainMedia}
                  mute={true}
                  mainClassname={'flex justify-center items-center w-screen sm:w-full lg:w-[436px] h-full'}
                  videoClassname={'flex justify-center items-center w-full h-full'}
                  imageClassname={'w-full h-full object-contain object-center'}
                  heroUiClassname={'w-full h-full object-contain object-center'}
                />
              </AnimateInView>
              
              <AnimateInView 
                className="flex justify-center items-center w-full lg:w-[calc(100%-436px)] h-full"
                direction="right"
                delay={0.6}
                duration={0.8}
              >
                {/* Text */}
                <div className="flex flex-col justify-center w-full lg:w-[320px] h-fit gap-2">
                  <h2 className="font-montserrat text-[20px] text-[#1F0812] leading-[150%] font-medium">
                    {data?.mainDetail?.title}
                  </h2>
                  <h2 className="font-montserrat text-[16px] text-[#1F0812] leading-[150%] font-normal">
                    {data?.mainDetail?.detail}
                  </h2>
                </div>
              </AnimateInView>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

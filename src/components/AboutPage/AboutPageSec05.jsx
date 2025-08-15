'use client'
import Media from '../Media/Media'
import { AnimateInView } from '../animations'

export default function AboutPageSec05({ data }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 py-[44px] sm:py-[80px] lg:py-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="flex flex-col w-full sm:w-[592px] lg:w-full gap-8 sm:gap-12 lg:gap-[64px] xl:gap-[72px]">
            {/* Header */}
            <AnimateInView 
              className="flex flex-col justify-center w-full gap-8 lg:gap-12"
              direction="up"
              delay={0.1}
              duration={0.8}
            >
              <h2 className="font-montserrat text-[36px] sm:text-[48px] lg:text-[60px] text-black font-bold italic uppercase tracking-wider whitespace-pre-line leading-[100%]">
                {data?.BackgroundHeader}
              </h2>
              <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-black font-normal leading-[180%] xl:whitespace-pre-line">
                {data?.BackgroundDetail}
              </p>
            </AnimateInView>
            
            {/* Video */}
            <AnimateInView 
              className="flex justify-center items-center w-full sm:w-[592px] lg:w-full gap-5"
              direction="up"
              delay={0.4}
              duration={0.8}
            >
              <Media
                src={data?.BackgroundImag}
                mute={true}
                mainClassname={'flex justify-center items-center w-full h-full'}
                videoClassname={'flex justify-center items-center w-full h-full'}
                imageClassname={'w-full h-full object-cover object-center'}
                heroUiClassname={'w-full h-full object-cover object-center'}
              />
            </AnimateInView>
          </div>
        </div>
      </div>
    </section>
  )
}

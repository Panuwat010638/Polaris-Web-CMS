'use client'
import { Image } from '@heroui/react'
import { AnimateInView } from '../animations'

export default function AboutPageSec02({ data }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[44px] sm:pb-[80px] lg:pb-[120px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="flex flex-col lg:flex-row justify-between items-center w-full sm:w-[592px] lg:w-full h-full gap-8 lg:gap-12">
            <AnimateInView 
              className="flex flex-col justify-center w-full lg:w-[calc(100%-378px)] gap-8 lg:gap-12"
              direction="left"
              delay={0.1}
              duration={0.8}
            >
              <h2 className="font-montserrat text-[36px] sm:text-[48px] lg:text-[60px] text-black font-bold italic uppercase tracking-wide whitespace-pre-line leading-[100%]">
                {data?.AboutHeader}
              </h2>
              <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-black font-normal leading-[180%] xl:whitespace-pre-line">
                {data?.AboutDetail}
              </p>
            </AnimateInView>
            
            <AnimateInView 
              className="flex justify-center items-center w-full sm:w-[330px]"
              direction="right"
              delay={0.3}
              duration={0.8}
            >
              <Image
                quality={100}
                className="object-contain object-center w-full"
                classNames={{ wrapper: 'object-contain w-full' }}
                radius="none"
                src={data?.AboutImag?.url}
                placeholder="blur"
                alt={data?.AboutImag?.alt ? data?.AboutImag?.alt : 'POLARISlogo'}
                title={data?.AboutImag?.alt ? data?.AboutImag?.alt : 'POLARISlogo'}
                width="100%"
                height="100%"
              />
            </AnimateInView>
          </div>
        </div>
      </div>
    </section>
  )
}

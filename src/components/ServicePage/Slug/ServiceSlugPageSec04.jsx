'use client'
import React from 'react'
import { AnimateInView } from '../../animations'

export default function ServiceSlugPageSec04({data}) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[40px] sm:pb-[48px] lg:pb-[64px] pt-[80px] sm:pt-[100px] lg:pt-[120px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
            {/* Content */}
            <AnimateInView 
              className='flex flex-col justify-center items-center w-full sm:w-[592px] lg:w-full h-full gap-8 lg:gap-10'
              direction="up"
              delay={0.1}
              duration={0.8}
            >
                {/* Header */}
                <h2 className='font-montserrat text-[32px] sm:text-[36px] lg:text-[40px] text-black font-semibold leading-[125%] text-center lg:text-start'>
                    {data?.header}
                </h2>
                <p className='font-montserrat text-[16px] text-[#1F0812] font-normal leading-[150%]'>
                    {data?.description}
                </p>
            </AnimateInView>
        </div>
      </div>
    </section>
  )
}

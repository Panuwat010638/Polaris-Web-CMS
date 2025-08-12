'use client'
import React from 'react'
import { AnimateInView } from '../animations'

export default function AboutPageSec03({ data }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[44px] sm:pb-[80px] lg:pb-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <AnimateInView 
            className="flex flex-col lg:flex-row justify-between w-full sm:w-[592px] lg:w-full p-8 sm:p-12 lg:p-[64px] gap-6 sm:gap-8 lg:gap-12 border-[2px] border-black"
            direction="up"
            delay={0.2}
            duration={0.8}
          >
            {/* L */}
            <AnimateInView 
              className="flex flex-col w-full lg:w-[350px] justify-center gap-4 lg:gap-1"
              direction="left"
              delay={0.4}
              duration={0.6}
            >
              <h2 className="font-montserrat text-[36px] sm:text-[52px] lg:text-[68px] text-transparent inline bg-clip-text bg-gradient-to-br from-[#e29eff] from-[20%] to-[#00FDBB] font-bold italic whitespace-pre-line leading-[100%]">
                {data?.MissionHeader}
              </h2>
              <svg
                width="50"
                height="47"
                viewBox="0 0 50 47"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 24.0587L38.5294 24.0587"
                  stroke="black"
                  strokeWidth="9"
                  strokeLinecap="square"
                  strokeLinejoin="round"
                />
                <path
                  d="M27.9414 7L45.0002 23.7647L27.9414 40.5294"
                  stroke="black"
                  strokeWidth="9"
                  strokeLinecap="square"
                  strokeLinejoin="round"
                />
              </svg>
            </AnimateInView>
            
            {/* R */}
            <AnimateInView 
              className="flex justify-center items-center w-full lg:w-[calc(100%-398px)]"
              direction="right"
              delay={0.6}
              duration={0.6}
            >
              <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-black font-normal leading-[180%] xl:whitespace-pre-line">
                {data?.MissionDetail}
              </p>
            </AnimateInView>
          </AnimateInView>
        </div>
      </div>
    </section>
  )
}

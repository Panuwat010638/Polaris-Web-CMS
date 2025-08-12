'use client'
import React from 'react'
import { AnimateInView } from '../animations'
import { motion } from 'framer-motion'

export default function ServicePageSec01({ data }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[44px] sm:pb-[72px] lg:pb-[100px] pt-[128px] lg:pt-[250px]">
        <div className="flex flex-col w-full h-full justify-center items-center gap-4">
          {/* Content */}
          <AnimateInView 
            className="flex flex-col w-full sm:w-[592px] lg:w-full justify-center gap-8 relative border-black lg:border-none pb-4 lg:pb-0"
            direction="up"
            delay={0.1}
            duration={0.8}
          >
            {/* Animated Border Line */}
            <motion.div 
              className="absolute bottom-0 left-0 h-[1px] bg-black lg:hidden"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              transition={{
                duration: 0.8,
                delay: 0.5,
                ease: [0.25, 0.25, 0.25, 0.75]
              }}
              viewport={{
                once: true,
                amount: 0.1
              }}
            />
            
            {/* Header */}
            <h1 className="font-montserrat text-[36px] sm:text-[52px] lg:text-[64px] text-black font-medium leading-[111%] whitespace-pre-line  uppercase">
              {data?.HeaderTop + '\n'}
              <span className="font-montserrat text-[36px] sm:text-[52px] lg:text-[64px] text-black font-bold italic leading-[111%] uppercase">
                {data?.HeaderBottom + ' '}
                <span
                  className="font-montserrat text-[36px] sm:text-[52px] lg:text-[64px] text-transparent font-bold italic leading-[111%] uppercase
                inline bg-clip-text bg-gradient-to-br from-[#e29eff] from-[40%] to-[#00FDBB]"
                >
                  {data?.HeaderHighlight}
                </span>
              </span>
            </h1>
            {/* Detail */}
            <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-black font-normal leading-[180%] lg:whitespace-pre-line ">
              {data?.Detail}
            </p>
          </AnimateInView>
          
          {/* Arrow */}
          <AnimateInView 
            className="hidden lg:flex justify-end items-center w-full pb-4 relative"
            direction="right"
            delay={0.4}
            duration={0.6}
          >
            {/* Animated Border Line */}
            <motion.div 
              className="absolute bottom-0 left-0 h-[1px] bg-black"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              transition={{
                duration: 0.8,
                delay: 0.7,
                ease: [0.25, 0.25, 0.25, 0.75]
              }}
              viewport={{
                once: true,
                amount: 0.1
              }}
            />
            
            <svg
              width="115"
              height="71"
              viewBox="0 0 115 71"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 35.7188H99"
                stroke="black"
                strokeWidth="9"
                strokeLinecap="square"
                strokeLinejoin="round"
              />
              <path
                d="M81 7L110 35.5L81 64"
                stroke="black"
                strokeWidth="9"
                strokeLinecap="square"
                strokeLinejoin="round"
              />
            </svg>
          </AnimateInView>
        </div>
      </div>
    </section>
  )
}

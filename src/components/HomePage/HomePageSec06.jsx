'use client'
import { useState, useEffect } from 'react'
import Media from '../Media/Media'
import { Image } from '@heroui/react'
import Link from 'next/link'
import { AnimateInView } from '../animations'

export default function HomePageSec06({ data }) {
  const [activeIndex, setActiveIndex] = useState(0)
  
  const updateActiveIndex = (newIndex) => {
    if (newIndex < 0) {
      newIndex = data?.listArchitectural?.slice(0, 4)?.length - 1
    } else if (newIndex > data?.listArchitectural?.slice(0, 4)?.length - 1) {
      newIndex = 0
    }
    setActiveIndex(newIndex)
  }
  
  useEffect(() => {
    const interval = setInterval(() => {
      updateActiveIndex(activeIndex + 1)
    }, 5000)

    return () => {
      clearInterval(interval)
    }
  })
  
  return (
    <section className="bg-[#D9D9D9]">
      <div className="max-w-7xl mx-auto py-10 lg:py-0 px-6 xl:px-12">
        <div className="flex flex-col w-full h-full justify-center items-center">
          <div className="flex flex-col lg:flex-row justify-center w-full sm:w-[592px] lg:w-full h-full lg:h-[854px]">
            {/* L */}
            <AnimateInView 
              className="flex flex-col justify-center items-center lg:bg-[#F2F2F2] w-full lg:w-[496px] gap-8 lg:gap-12 py-10 lg:py-0"
              direction="left"
              delay={0.1}
              duration={0.8}
            >
              <h2 className="text-[18px] ss:text-[24px] sm:text-[36px] lg:text-[48px] text-black font-montserrat font-bold italic text-center whitespace-pre-line leading-[105%]">
                {data?.ArchitecturalHeader}
              </h2>
              <Media
                src={data?.imageArchitectural}
                mute={true}
                mainClassname={
                  'flex justify-center items-center w-full sm:w-[402px] h-full lg:h-[496px] overflow-hidden'
                }
                videoClassname={'flex justify-center items-center w-full h-full'}
                imageClassname={'w-full h-full object-contain sm:object-cover object-center'}
                heroUiClassname={'w-full h-full object-contain sm:object-cover object-center'}
              />
              <Link
                href={data?.ButtonArchitectural?.url}
                className="flex justify-center items-center w-[200px] gap-1 h-[40px] border-[1px] border-black rounded-full text-[14px] font-normal text-[#1F0812] leading-[100%] hover:bg-black hover:text-white transition-all duration-300"
              >
                {data?.ButtonArchitectural?.title}
                <svg
                  width="28"
                  height="16"
                  viewBox="0 0 28 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.974853 8.9474L0.974854 6.99777L24.2129 6.99835L18.7152 1.50071L20.0943 0.121645L27.9457 7.97301L20.1002 15.8184L18.7154 14.4336L24.2071 8.94188L0.974853 8.9474Z"
                    fill="currentColor"
                  />
                </svg>
              </Link>
            </AnimateInView>
            
            {/* R */}
            <AnimateInView 
              className="flex flex-col justify-center items-center w-full lg:w-[calc(100%-496px)] py-10 lg:py-0"
              direction="right"
              delay={0.3}
              duration={0.8}
            >
              {/* Carousel Container */}
              <div className="flex overflow-hidden w-full h-full transition-transform duration-300 ease-in-out">
                {data?.listArchitectural?.slice(0, 4)?.map((item, index) => (
                  <div
                    key={index}
                    style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                    className="flex flex-col justify-center items-center min-w-full w-full gap-4 transition-all duration-500 ease-in-out lg:px-10 xl:px-[72px]"
                  >
                    <div className="flex justify-center items-center w-full h-full">
                      <Image
                        quality={100}
                        className="object-cover object-center w-full h-full"
                        classNames={{
                          wrapper: 'object-cover w-full h-full',
                        }}
                        radius="none"
                        src={item?.image?.url}
                        placeholder="blur"
                        alt={item?.image?.alt ? item?.image?.alt : 'POLARISlogo'}
                        title={item?.image?.alt ? item?.image?.alt : 'POLARISlogo'}
                        width="100%"
                        height="100%"
                      />
                    </div>
                  </div>
                ))}
              </div>
              
         
            </AnimateInView>
          </div>
        </div>
      </div>
    </section>
  )
}

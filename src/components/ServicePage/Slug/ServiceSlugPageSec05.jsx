'use client'
import Link from 'next/link'
import { AnimateInView, StaggerContainer, StaggerItem } from '../../animations'

export default function ServiceSlugPageSec05({ data }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[40px] sm:pb-[48px] lg:pb-[64px] pt-2 sm:pt-[24px] lg:pt-[40px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="flex flex-col justify-center w-full h-full gap-[48px] sm:gap-[72px] lg:gap-[90px]">
            {/* List */}
            <StaggerContainer 
              className="flex flex-col justify-center w-full gap-6 lg:gap-9"
              delayChildren={0.2}
              staggerDelay={0.15}
            >
              {/* Key */}
              <StaggerItem 
                className="flex flex-col w-full gap-2"
                direction="up"
                distance={30}
              >
                <h2 className="font-montserrat text-[18px] lg:text-[20px] text-[#1F0812] leading-[150%] font-semibold">
                  {'Key Highlights'}
                </h2>
                <ul className="flex flex-col w-full gap-1">
                  {data?.KeyHighlights?.map((item, index) => (
                    <li
                      key={index + item?.title}
                      className="font-montserrat text-[16px] text-[#1F0812] leading-[150%] font-normal"
                    >
                      <b className="font-medium">{item?.title + ' '}</b>
                      {item?.detail}
                    </li>
                  ))}
                </ul>
              </StaggerItem>

              {/* Idea */}
              <StaggerItem 
                className="flex flex-col w-full gap-1"
                direction="up"
                distance={30}
              >
                <h2 className="font-montserrat text-[18px] lg:text-[20px] text-[#1F0812] leading-[150%] font-semibold">
                  {'Ideal For'}
                </h2>
                <ul className="flex flex-col w-full gap-1 list-disc pl-6">
                  {data?.IdealFor?.map((item, index) => (
                    <li
                      key={index + item?.title}
                      className="font-montserrat text-[16px] text-[#1F0812] leading-[150%] font-medium"
                    >
                      {item?.title}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            </StaggerContainer>
            
            {/* Button */}
            <AnimateInView 
              className="flex justify-between items-center w-full gap-6"
              direction="up"
              delay={0.5}
              duration={0.6}
            >
              {/* Back */}
              <Link
                href={data?.Button?.back}
                className="flex justify-center items-center w-[136px] h-[40px] border-[1px] border-black rounded-full text-[14px] font-normal  hover:bg-black text-black hover:text-white transition-all duration-500 leading-[100%]"
              >
                <svg
                  className="mr-[10px]"
                  width="27"
                  height="16"
                  viewBox="0 0 27 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M26.9705 6.9984L26.9705 8.94803L3.73243 8.94745L9.23008 14.4451L7.85101 15.8242L-0.000353439 7.97279L7.84507 0.127373L9.22992 1.51223L3.73822 7.00393L26.9705 6.9984Z"
                    fill="currentColor"
                  />
                </svg>
                Back
              </Link>
              {/* Next */}
              <Link
                href={data?.Button?.next}
                className="flex justify-center items-center w-[136px] h-[40px] border-[1px] border-black rounded-full text-[14px] font-normal hover:bg-black text-black hover:text-white transition-all duration-500 leading-[100%]"
              >
                Next
                <svg
                  width="28"
                  height="16"
                  className="ml-[10px]"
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
          </div>
        </div>
      </div>
    </section>
  )
}

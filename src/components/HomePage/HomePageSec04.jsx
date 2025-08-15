'use client'
import Media from '../Media/Media'
import Link from 'next/link'
import { AnimateInView, StaggerContainer, StaggerItem } from '../animations'

export default function HomePageSec04({ data }) {
  return (
    <section className="bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 py-[44px] sm:py-[80px] lg:py-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center gap-8 lg:gap-12">
          {/* Header */}
          <AnimateInView 
            className="flex flex-col items-center w-full sm:w-[592px] lg:w-full gap-3"
            direction="up"
            delay={0.1}
          >
            {/* Top */}
            <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-1 lg:gap-4">
              <h2 className="text-[20px] ss:text-[24px] sm:text-[36px] lg:text-[48px]  text-black font-montserrat font-bold italic text-center whitespace-pre-line leading-[105%]">
                {data?.ActionHeader}
              </h2>
              <h2 className="text-[20px] ss:text-[24px] sm:text-[36px] lg:text-[48px] text-transparent inline bg-clip-text bg-gradient-to-br from-[#e29eff] from-[40%] to-[#00FDBB] font-montserrat font-bold italic text-center whitespace-pre-line leading-[105%]">
                {data?.ActionHeaderHighlight}
              </h2>
            </div>
            {/* Bottom */}
            <p className="text-[16px] text-black font-normal leading-[125%] text-center">
              {data?.ActionDetail}
            </p>
          </AnimateInView>
          
          {/* Content */}
          <StaggerContainer 
            className="grid grid-cols-2 lg:grid-cols-4 w-full sm:w-[592px] lg:w-full h-full gap-4"
            delayChildren={0.3}
            staggerDelay={0.15}
          >
            {data?.listBackground?.map((item, index) => (
              <StaggerItem
                key={index + item?.Header}
                className={`${index <= 1 ? ' col-span-2' : ' col-span-1'} flex flex-col items-center w-full gap-4`}
                direction="up"
                distance={40}
              >
                <div className="w-full h-full">
                  <Media
                    src={item?.media}
                    mute={true}
                    mainClassname={`flex justify-center items-center w-full h-full lg:h-[386px] overflow-hidden
                    ${index <= 1 ? ' h-full lg:h-[386px]' : ' h-full lg:h-[478px]'}`}
                    videoClassname={'w-full h-full object-cover'}
                    imageClassname={'w-full h-full object-cover object-center'}
                    heroUiClassname={'w-full h-full object-cover object-center'}
                  />
                </div>

                <h3 className="text-[16px] text-black font-bold leading-[125%]">{item?.Header}</h3>
              </StaggerItem>
            ))}
          </StaggerContainer>
          
          {/* Button */}
          <AnimateInView 
            className="flex justify-center items-center"
            direction="up"
            delay={0.6}
          >
            <Link
              href={data?.ActionButton?.url}
              className="flex justify-center items-center px-6 lg:px-8 gap-1 h-[40px] border-[1px] border-black rounded-full text-[14px] font-normal text-[#1F0812] leading-[100%] hover:bg-black hover:text-white transition-all duration-300"
            >
              {data?.ActionButton?.title}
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
        </div>
      </div>
    </section>
  )
}

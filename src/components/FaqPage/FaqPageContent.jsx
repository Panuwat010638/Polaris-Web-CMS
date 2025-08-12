'use client'
import { useState } from 'react'
import { AnimateInView, StaggerContainer, StaggerItem } from '../animations'

export default function FaqPageContent({ data }) {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }
  
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[44px] lg:pb-[100px]">
        <div className="flex flex-col justify-center items-center w-full">
          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 w-full sm:w-[592px] lg:w-full h-full gap-10 lg:gap-14 xl:gap-20">
            {/* L */}
            <AnimateInView 
              className="flex flex-col w-full gap-9"
              direction="left"
              delay={0.2}
              duration={0.8}
            >
              <StaggerContainer 
                className="flex flex-col w-full gap-9"
                delayChildren={0.1}
                staggerDelay={0.1}
              >
                {data?.listHighlight?.map((item, index) => (
                  <StaggerItem 
                    key={index} 
                    className="flex flex-col w-full gap-4"
                    direction="up"
                    distance={30}
                  >
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 36 36"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect width="35.3011" height="35.3011" rx="17.6506" fill="#CEFFF2" />
                      <g clipPath="url(#clip0_387_1158)">
                        <path
                          d="M17.4993 20.8605V20.8885M15.9062 15.7109C15.9062 14.8141 16.6198 14.0871 17.5 14.0871C18.3802 14.0871 19.0937 14.8141 19.0938 15.7109C19.0938 16.6078 18.3802 17.3348 17.5 17.3348C17.5 17.3348 17.4993 17.8195 17.4993 18.4174M23.875 17.673C23.875 21.1939 21.0208 24.048 17.5 24.048C13.9792 24.048 11.125 21.1939 11.125 17.673C11.125 14.1522 13.9792 11.298 17.5 11.298C21.0208 11.298 23.875 14.1522 23.875 17.673Z"
                          stroke="black"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_387_1158">
                          <rect
                            width="17.6506"
                            height="17.6506"
                            fill="white"
                            transform="translate(8.82617 9)"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                    <div className="flex flex-col w-full gap-2">
                      <h2 className="font-montserrat text-start text-[14px] text-[#53686A] font-semibold leading-[150%] whitespace-pre-line">
                        {item?.title}
                      </h2>
                      <p className="font-montserrat text-start text-[12px] text-[#53686A] font-normal leading-[165%] whitespace-pre-line">
                        {item?.detail}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </AnimateInView>
            
            {/* R */}
            <AnimateInView 
              className="flex flex-col w-full gap-8 sm:gap-9 p-6 sm:p-10 bg-[#FAFAFA]"
              direction="right"
              delay={0.4}
              duration={0.8}
            >
              <StaggerContainer 
                className="flex flex-col w-full gap-8 sm:gap-9"
                delayChildren={0.2}
                staggerDelay={0.08}
              >
                {data?.listFaq?.map((item, index) => (
                  <StaggerItem
                    key={index}
                    className="w-full overflow-hidden transition-shadow duration-300"
                    direction="up"
                    distance={25}
                  >
                    {/* Question Button */}
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full flex justify-between gap-6 outline-none ring-0 focus:outline-none focus:ring-0"
                    >
                      <h3 className="w-[calc(100%-56px)] font-montserrat text-start text-[14px] text-[#1B263B] font-semibold leading-[125%]">
                        {item?.title}
                      </h3>
                      <div className="flex items-center justify-center p-1 h-[32px]">
                        <div
                          className={`flex flex-col justify-center w-[24px] h-[24px] items-center gap-y-[4px] transition-all duration-500 ${openIndex == index ? ' rotate-45' : ''}`}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M9.99935 4.16669V15.8334M4.16602 10H15.8327"
                              stroke="#1E1E1E"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </button>

                    {/* Answer Content */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="flex flex-col gap-3 mt-4">
                        <p className="text-[14px] text-[#1E1E1E] font-normal leading-[150%] whitespace-pre-line">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </AnimateInView>
          </div>
        </div>
      </div>
    </section>
  )
}

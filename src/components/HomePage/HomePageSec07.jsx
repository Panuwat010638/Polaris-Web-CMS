'use client'
import Link from 'next/link'
import { Image } from '@heroui/react'
import { useState } from 'react'

export default function HomePageSec07({ data }) {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }
  return (
    <section className="bg-[#ECEEED]">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 2xl:px-0 py-[48px] lg:py-[80px]">
        <div className="flex flex-col justify-center items-center w-full h-full gap-8 lg:gap-10">
          {/* Content */}
          <div className="flex lfex-col items-center justify-center lg:grid lg:grid-cols-2 w-full sm:w-[592px] lg:w-full gap-[24px] lg:gap-[48px]">
            {/* L */}
            <div className="hidden lg:flex justify-center items-center w-full">
              <Image
                quality={100}
                className="object-cover object-center w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]"
                classNames={{
                  wrapper:
                    'object-cover w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]',
                }}
                radius="none"
                src={data?.faqMedia?.r2Urls?.original}
                placeholder="blur"
                alt={data?.faqMedia?.alt ? data?.faqMedia?.alt : 'Faq Media'}
                title={data?.faqMedia?.alt ? data?.faqMedia?.alt : 'Faq Media'}
                width="100%"
                height="100%"
              />
            </div>
            {/* R */}
            <div className="flex flex-col w-full gap-8 lg:gap-10">
              <div className="flex flex-col  items-center lg:items-start justify-center w-full gap-2">
                <h2 className="text-[#434745] text-[16px] xl:text-[20px] font-normal leading-[125%]">
                  {data?.faqHeader}
                </h2>
                <b className="text-[#14402F] text-[24px] sm:text-[32px] xl:text-[40px] font-bold leading-[125%]">
                  Frequently asked questions
                </b>
              </div>
              <div className="flex flex-col w-full gap-2 sm:gap-4">
                {data?.listFaq?.map((item, index) => (
                  <div
                    key={index}
                    className={`py-4 px-6 ${openIndex == index ? ' bg-[#14402F]' : 'bg-[#488B71]'} border-[1px] w-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px] overflow-hidden transition-shadow duration-300`}
                  >
                    {/* Question Button */}
                    <button
                      onClick={() => toggleAccordion(index)}
                      className={`w-full  flex justify-between gap-6 outline-none ring-0 focus:outline-none focus:ring-0`}
                    >
                      <h3 className=" w-[calc(100%-56px)] text-start text-[16px] lg:text-[20px] text-[#F2F2F2] font-bold leading-[150%]">
                        {item?.title}
                      </h3>
                      <div
                        className={`flex items-center justify-center p-1 h-[32px] rounded-full bg-[#EFDE81]`}
                      >
                        <div className="flex flex-col justify-center w-[24px] h-[24px] items-center gap-y-[4px]">
                          <svg
                            className={`min-w-[20px] min-h-[2px] rounded transition-all duration-500 ${openIndex !== index ? 'translate-y-[4px] rotate-90 ' : 'translate-y-[3px] rotate-0 '}`}
                            width="20"
                            height="2"
                            viewBox="0 0 20 2"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path className={`  stroke-[#181A19]`} d="M0 1H32" strokeWidth="2" />
                          </svg>
                          <svg
                            className={`min-w-[20px] min-h-[2px] rounded  transition-all duration-500 ${openIndex !== index ? '-translate-y-[2px] -rotate-0 ' : 'translate-y-[-3px] rotate-0 '}`}
                            width="20"
                            height="2"
                            viewBox="0 0 20 2"
                            fill="none"
                            xmlns="http://www.w3.org/ 2000/svg"
                          >
                            <path className={`stroke-[#181A19]`} d="M0 1H32" strokeWidth="2" />
                          </svg>
                        </div>
                      </div>
                    </button>

                    {/* Answer Content */}
                    <div
                      className={`overflow-hidden transition-all duration-300  ${
                        openIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="flex flex-col  gap-3 mt-4">
                        <p className="text-[14px] lg:text-[16px] text-[#F2F2F2] font-normal leading-[150%] whitespace-pre-line">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

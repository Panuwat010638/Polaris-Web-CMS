'use client'
import Link from 'next/link'

export default function Cta({ data }) {
  return (
    <section  className="bg-transparent overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 py-[100px] sm:py-[120px] lg:py-[180px]">
        <div className="flex flex-col w-full h-full justify-center items-center relative">
          {/* Content */}
          <div className="flex flex-col justify-center items-center w-full h-full gap-6 sm:gap-8 lg:gap-[72px]">
            {/* Header */}
            <div className="flex flex-col w-full justify-center items-center gap-3">
              <h2 className="font-montserrat text-[32px] sm:text-[42px] lg:text-[69px] text-black font-bold italic leading-[125%] text-center">
                {data?.header}
              </h2>
              <p className="font-montserrat text-[16px] sm:text-[20px] lg:text-[24px] text-black font-medium leading-[125%] text-center lg:whitespace-pre-line">
                {data?.detail}
              </p>
            </div>
            {/* Button */}
            <div className="flex justify-center items-center w-full sm:w-auto">
              <Link
                href={data?.Button?.url}
                className="flex justify-center items-center px-6 lg:px-8 gap-1 h-[40px] bg-black hover:bg-transparent transition-all duration-500 border-[1px] border-black rounded-full text-[14px] font-normal text-white hover:text-black leading-[100%]"
              >
                {data?.Button?.title}
                
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

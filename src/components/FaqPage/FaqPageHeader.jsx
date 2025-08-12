'use client'
import { AnimateInView } from '../animations'

export default function FaqPageHeader({ data }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[44px] lg:pb-[100px] pt-[128px] lg:pt-[250px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="flex flex-col w-full sm:w-[592px] lg:w-full justify-center items-center gap-9 lg:gap-12">
            {/* Header */}
            <AnimateInView 
              direction="up"
              delay={0.1}
              duration={0.8}
            >
              <h1 className="font-montserrat text-[48px] sm:text-[72px] lg:text-[90px] text-black font-medium leading-[111%] whitespace-pre-line text-center uppercase">
                {data?.HeaderTop + '\n'}
                <span className="font-montserrat text-[48px] sm:text-[72px] lg:text-[90px] text-black font-bold italic leading-[111%] text-center uppercase">
                  {data?.HeaderBottom + ' '}
                  <span className="font-montserrat text-[48px] sm:text-[72px] lg:text-[90px] text-transparent font-bold italic leading-[111%] text-center uppercase
                  inline bg-clip-text bg-gradient-to-br from-[#e29eff] from-[40%] to-[#00FDBB]">
                    {data?.HeaderHighlight}
                  </span>
                </span>
              </h1>
            </AnimateInView>
            
            {/* Detail */}
            <AnimateInView 
              direction="up"
              delay={0.4}
              duration={0.6}
            >
              <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-black font-normal leading-[180%] lg:whitespace-pre-line text-center">
                {data?.Detail}
              </p>
            </AnimateInView>
          </div>
        </div>
      </div>
    </section>
  )
}

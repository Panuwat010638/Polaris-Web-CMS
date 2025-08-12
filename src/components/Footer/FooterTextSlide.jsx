import React from 'react'
import RotatingText from '../ShareComponent/RotatingText'
export default function FooterTextSlide({ data }) {
  return (
    <section className="bg-black relative z-10">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 py-6">
        <div className="flex flex-col justify-center items-center w-full">
            {/* Content */}
          <div className="flex justify-center items-center w-full gap-5 ss:gap-6">
            <p className="font-montserrat w-[calc(100%-200px)] ss:w-auto text-[18px] ss:text-[24px] sm:text-[36px] lg:text-[48px] text-white font-bold leading-[125%] text-right">
              {data?.Prefix}
            </p>
            {/* Slide */}
            <RotatingText
              texts={data?.ListText}
              mainClassName=" w-[180px] ss:w-[260px] sm:w-[320px] lg:w-[500px] h-fit lg:h-auto overflow-hidden px-1 py-0.5 flex justify-start items-start"
              staggerFrom={'lines'}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-120%' }}
              staggerDuration={1}
              splitLevelClassName="overflow-hidden inline font-montserrat text-[18px] ss:text-[24px] sm:text-[36px] lg:text-[48px] font-bold leading-[125%] "
              transition={{ ease: 'easeOut', damping: 30, stiffness: 400 }}
              rotationInterval={2000}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

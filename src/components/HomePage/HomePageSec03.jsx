'use client'
import { Image } from '@heroui/image'
import { useState, useEffect } from 'react'

export default function HomePageSec03({ data }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const updateActiveIndex = (newIndex) => {
    if (newIndex < 0) {
      newIndex = data?.listPromotion?.length - 1
    } else if (newIndex > data?.listPromotion?.length - 1) {
      newIndex = 0
    }
    setActiveIndex(newIndex)
  }
  useEffect(() => {
    const interval = setInterval(() => {
      // เรียกใช้ฟังก์ชันเพื่อเปลี่ยนตำแหน่งทุก 5 วินาที
      updateActiveIndex(activeIndex + 1)
    }, 10000)

    return () => {
      // เมื่อ component ถูก unmount ให้ล้าง interval
      clearInterval(interval)
    }
  })
  return (
    <section className="bg-[#ECEEED]">
      <div className="max-w-[1400px] mx-auto lg:px-5 2xl:px-0 pb-[48px] lg:pb-[80px]">
        <div className="flex flex-col justify-center items-center w-full">
          {/* Content M */}
          <div className="flex flex-col items-center justify-center w-full sm:w-[592px] lg:w-full gap-6">
            <div className="flex overflow-hidden w-full transition-transform duration-300 ease-in-out">
              {data?.listPromotion?.map((item, index) => (
                <div
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                  key={index}
                  className="flex flex-col justify-center items-center min-w-full w-full gap-4 transition-all duration-300 ease-in-out"
                >
                  <div className="flex justify-center items-center  w-full h-[356px] sm:rounded-[24px] lg:rounded-[40px]">
                    <Image
                      quality={100}
                      className="object-cover object-center w-full h-full  sm:rounded-[24px] lg:rounded-[40px]"
                      classNames={{
                        wrapper: 'object-cover w-full h-full  sm:rounded-[24px] lg:rounded-[40px]',
                      }}
                      radius="none"
                      src={item?.image?.r2Urls?.original}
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
            <div className="flex justify-center items-center w-full gap-4">
              {/* Dots Indicator */}
              <div className="flex gap-2">
                {data?.listPromotion?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                      index === activeIndex ? 'bg-[#14402F]' : 'bg-[#ADB5B2]'
                    }`}
                    aria-label={`Go to card ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

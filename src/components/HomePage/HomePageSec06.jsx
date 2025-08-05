'use client'
import { Image } from '@heroui/image'
import { useState, useEffect } from 'react'

export default function HomePageSec06({ data }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const updateActiveIndex = (newIndex) => {
    if (newIndex < 0) {
      newIndex = data?.listChoose?.slice(0, 4)?.length - 1
    } else if (newIndex > data?.listChoose?.slice(0, 4)?.length - 1) {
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
    <section className="bg-[#14402F]">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 2xl:px-0 py-6 lg:py-8">
        <div className="flex flex-col justify-center items-center w-full h-full gap-8 lg:gap-10">
          {/* Content D */}
          <div className="hidden lg:flex justify-between w-full sm:w-[592px] lg:w-full gap-8 lg:gap-[100px]">
            {/* L */}
            <div className="flex flex-col justify-between w-full lg:w-[340px] gap-6">
              {/* Top */}
              <div className="flex flex-col w-full gap-4">
                <div className="flex flex-col w-full gap-2">
                  <h2 className="text-[#F2F2F2] text-[16px] xl:text-[20px] font-normal leading-[125%]">
                    {data?.chooseHeader}
                  </h2>
                  <b className="text-[#EFDE81] text-[24px] sm:text-[32px] xl:text-[40px] font-bold leading-[125%]">
                    Variegated Zone
                  </b>
                </div>
                <div className="flex flex-col w-full gap-2 lg:h-[200px] xl:h-[272px]">
                  <h3 className="text-[16px] xl:text-[20px] text-white font-bold leading-[130%]">
                    {data?.listChoose[activeIndex]?.title}
                  </h3>
                  <p className="text-[16px] xl:text-[20px] text-white font-normal leading-[150%]">
                    {data?.listChoose[activeIndex]?.detail}
                  </p>
                </div>
              </div>
              {/* Bot */}
              <div className="flex justify-start items-center w-full gap-2">
                {/* Previous Button */}
                <button
                  onClick={() => updateActiveIndex(activeIndex - 1)}
                  className="flex items-center justify-center transition-colors duration-200"
                  aria-label="Previous card"
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <mask
                      id="mask0_978_456"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="48"
                      height="48"
                    >
                      <rect width="48" height="48" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_978_456)">
                      <path
                        d="M24 31.3L26.1 29.2L22.4 25.5H31.5V22.5H22.4L26.1 18.8L24 16.7L16.7 24L24 31.3ZM24 44C21.2667 44 18.6833 43.475 16.25 42.425C13.8167 41.375 11.6917 39.9417 9.875 38.125C8.05833 36.3083 6.625 34.1833 5.575 31.75C4.525 29.3167 4 26.7333 4 24C4 21.2333 4.525 18.6333 5.575 16.2C6.625 13.7667 8.05833 11.65 9.875 9.85C11.6917 8.05 13.8167 6.625 16.25 5.575C18.6833 4.525 21.2667 4 24 4C26.7667 4 29.3667 4.525 31.8 5.575C34.2333 6.625 36.35 8.05 38.15 9.85C39.95 11.65 41.375 13.7667 42.425 16.2C43.475 18.6333 44 21.2333 44 24C44 26.7333 43.475 29.3167 42.425 31.75C41.375 34.1833 39.95 36.3083 38.15 38.125C36.35 39.9417 34.2333 41.375 31.8 42.425C29.3667 43.475 26.7667 44 24 44ZM24 41C28.7333 41 32.75 39.3417 36.05 36.025C39.35 32.7083 41 28.7 41 24C41 19.2667 39.35 15.25 36.05 11.95C32.75 8.65 28.7333 7 24 7C19.3 7 15.2917 8.65 11.975 11.95C8.65833 15.25 7 19.2667 7 24C7 28.7 8.65833 32.7083 11.975 36.025C15.2917 39.3417 19.3 41 24 41Z"
                        fill="#F2F2F2"
                      />
                    </g>
                  </svg>
                </button>

                {/* Next Button */}
                <button
                  onClick={() => updateActiveIndex(activeIndex + 1)}
                  className="flex items-center justify-center transition-colors duration-200"
                  aria-label="Next card"
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <mask
                      id="mask0_978_459"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="48"
                      height="48"
                    >
                      <rect width="48" height="48" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_978_459)">
                      <path
                        d="M24 31.3L31.3 24L24 16.7L21.9 18.8L25.6 22.5H16.5V25.5H25.6L21.9 29.2L24 31.3ZM24 44C21.2667 44 18.6833 43.475 16.25 42.425C13.8167 41.375 11.6917 39.9417 9.875 38.125C8.05833 36.3083 6.625 34.1833 5.575 31.75C4.525 29.3167 4 26.7333 4 24C4 21.2333 4.525 18.6333 5.575 16.2C6.625 13.7667 8.05833 11.65 9.875 9.85C11.6917 8.05 13.8167 6.625 16.25 5.575C18.6833 4.525 21.2667 4 24 4C26.7667 4 29.3667 4.525 31.8 5.575C34.2333 6.625 36.35 8.05 38.15 9.85C39.95 11.65 41.375 13.7667 42.425 16.2C43.475 18.6333 44 21.2333 44 24C44 26.7333 43.475 29.3167 42.425 31.75C41.375 34.1833 39.95 36.3083 38.15 38.125C36.35 39.9417 34.2333 41.375 31.8 42.425C29.3667 43.475 26.7667 44 24 44ZM24 41C28.7333 41 32.75 39.3417 36.05 36.025C39.35 32.7083 41 28.7 41 24C41 19.2667 39.35 15.25 36.05 11.95C32.75 8.65 28.7333 7 24 7C19.3 7 15.2917 8.65 11.975 11.95C8.65833 15.25 7 19.2667 7 24C7 28.7 8.65833 32.7083 11.975 36.025C15.2917 39.3417 19.3 41 24 41Z"
                        fill="#F2F2F2"
                      />
                    </g>
                  </svg>
                </button>
              </div>
            </div>
            {/* R */}
            <ul className="flex w-full lg:w-[calc(100%-440px)] gap-4">
              {data?.listChoose?.slice(0, 4).map((item, index) => (
                <li key={index}
                  className={`flex justify-center items-center transition-all duration-300 rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]
                    ${activeIndex == index ? ' aspect-square w-[calc(50%-12px)] brightness-100' : 'w-[calc(16%-12px)] brightness-50 opacity-80'}`}
                >
                  <Image
                    quality={100}
                    className=" object-cover object-center w-full h-full opacity-100 rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]"
                    classNames={{
                      wrapper: 'object-cover w-full h-full opacity-100 rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]',
                    }}
                    radius="none"
                    src={item?.image?.r2Urls?.original}
                    placeholder="blur"
                    alt={item?.image?.alt ? item?.image?.alt : 'POLARISlogo'}
                    title={item?.image?.alt ? item?.image?.alt : 'POLARISlogo'}
                    width="100%"
                    height="100%"
                  />
                </li>
              ))}
            </ul>
          </div>
          {/* Content M */}
          <div className="flex flex-col items-center justify-center lg:hidden w-full sm:w-[400px] gap-6">
            <div className="flex flex-col items-center justify-center w-full gap-2">
                  <h2 className="text-[#F2F2F2] text-[16px] xl:text-[20px] font-normal leading-[125%]">
                    {data?.chooseHeader}
                  </h2>
                  <b className="text-[#EFDE81] text-[24px] sm:text-[32px] xl:text-[40px] font-bold leading-[125%]">
                    Variegated Zone
                  </b>
                </div>
            <div className="flex overflow-hidden w-full transition-transform duration-300 ease-in-out">
              {data?.listChoose?.slice(0,4)?.map((item, index) => (
                <div
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                  key={index}
                  className="flex flex-col justify-center items-center min-w-full w-full gap-4 transition-all duration-300 ease-in-out"
                >
                  <div className="flex justify-center items-center  w-full h-[326px] rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]">
                    <Image
                      quality={100}
                      className="object-cover object-center w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]"
                      classNames={{
                        wrapper:
                          'object-cover w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]',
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
                  <div className="flex flex-col justify-center items-center w-full gap-2">
                    <h3 className="text-[16px] sm:text-[20px] text-white font-bold leading-[125%] text-center">
                      {item?.title}
                    </h3>
                    <p className="text-[16px] sm:text-[20px] text-white font-normal leading-[125%] text-center">
                      {item?.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center items-center w-full gap-4">
              {/* Previous Button */}
                <button
                  onClick={() => updateActiveIndex(activeIndex - 1)}
                  className="flex items-center justify-center transition-colors duration-200"
                  aria-label="Previous card"
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <mask
                      id="mask0_978_456"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="48"
                      height="48"
                    >
                      <rect width="48" height="48" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_978_456)">
                      <path
                        d="M24 31.3L26.1 29.2L22.4 25.5H31.5V22.5H22.4L26.1 18.8L24 16.7L16.7 24L24 31.3ZM24 44C21.2667 44 18.6833 43.475 16.25 42.425C13.8167 41.375 11.6917 39.9417 9.875 38.125C8.05833 36.3083 6.625 34.1833 5.575 31.75C4.525 29.3167 4 26.7333 4 24C4 21.2333 4.525 18.6333 5.575 16.2C6.625 13.7667 8.05833 11.65 9.875 9.85C11.6917 8.05 13.8167 6.625 16.25 5.575C18.6833 4.525 21.2667 4 24 4C26.7667 4 29.3667 4.525 31.8 5.575C34.2333 6.625 36.35 8.05 38.15 9.85C39.95 11.65 41.375 13.7667 42.425 16.2C43.475 18.6333 44 21.2333 44 24C44 26.7333 43.475 29.3167 42.425 31.75C41.375 34.1833 39.95 36.3083 38.15 38.125C36.35 39.9417 34.2333 41.375 31.8 42.425C29.3667 43.475 26.7667 44 24 44ZM24 41C28.7333 41 32.75 39.3417 36.05 36.025C39.35 32.7083 41 28.7 41 24C41 19.2667 39.35 15.25 36.05 11.95C32.75 8.65 28.7333 7 24 7C19.3 7 15.2917 8.65 11.975 11.95C8.65833 15.25 7 19.2667 7 24C7 28.7 8.65833 32.7083 11.975 36.025C15.2917 39.3417 19.3 41 24 41Z"
                        fill="#F2F2F2"
                      />
                    </g>
                  </svg>
                </button>

                {/* Next Button */}
                <button
                  onClick={() => updateActiveIndex(activeIndex + 1)}
                  className="flex items-center justify-center transition-colors duration-200"
                  aria-label="Next card"
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <mask
                      id="mask0_978_459"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="48"
                      height="48"
                    >
                      <rect width="48" height="48" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_978_459)">
                      <path
                        d="M24 31.3L31.3 24L24 16.7L21.9 18.8L25.6 22.5H16.5V25.5H25.6L21.9 29.2L24 31.3ZM24 44C21.2667 44 18.6833 43.475 16.25 42.425C13.8167 41.375 11.6917 39.9417 9.875 38.125C8.05833 36.3083 6.625 34.1833 5.575 31.75C4.525 29.3167 4 26.7333 4 24C4 21.2333 4.525 18.6333 5.575 16.2C6.625 13.7667 8.05833 11.65 9.875 9.85C11.6917 8.05 13.8167 6.625 16.25 5.575C18.6833 4.525 21.2667 4 24 4C26.7667 4 29.3667 4.525 31.8 5.575C34.2333 6.625 36.35 8.05 38.15 9.85C39.95 11.65 41.375 13.7667 42.425 16.2C43.475 18.6333 44 21.2333 44 24C44 26.7333 43.475 29.3167 42.425 31.75C41.375 34.1833 39.95 36.3083 38.15 38.125C36.35 39.9417 34.2333 41.375 31.8 42.425C29.3667 43.475 26.7667 44 24 44ZM24 41C28.7333 41 32.75 39.3417 36.05 36.025C39.35 32.7083 41 28.7 41 24C41 19.2667 39.35 15.25 36.05 11.95C32.75 8.65 28.7333 7 24 7C19.3 7 15.2917 8.65 11.975 11.95C8.65833 15.25 7 19.2667 7 24C7 28.7 8.65833 32.7083 11.975 36.025C15.2917 39.3417 19.3 41 24 41Z"
                        fill="#F2F2F2"
                      />
                    </g>
                  </svg>
                </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

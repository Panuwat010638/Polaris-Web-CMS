'use client'
import { Image } from '@heroui/image'

export default function HomePageSec02({ data }) {
  return (
    <section className="bg-black">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 py-[44px] sm:py-[80px] lg:py-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center gap-8 lg:gap-12">
          {/* Content */}
          <div className="flex flex-col items-center justify-center w-full h-full gap-6 sm:gap-10 lg:gap-[46px]">
            {/* Header */}
            <div className="flex justify-center items-center w-full">
              <h2 className="text-[20px] ss:text-[24px] sm:text-[36px] lg:text-[48px] text-white font-montserrat font-medium text-center whitespace-pre-line leading-[105%]">
                {data?.mainEntityHeader}
                <span className="text-[#C30EFF]">{data?.mainEntityHeaderHightlight}</span>
                {data?.mainEntityHeaderBack}
              </h2>
            </div>
            {/* Desktop */}
            <div className="hidden lg:grid  lg:grid-cols-4 w-full  gap-3 lg:gap-6">
              {/* 1 */}
              <div className="flex flex-col items-end justify-end col-span-1 w-full h-full gap-6 pb-[140px]">
                {/* T */}
                <div className="flex flex-col bg-white w-full p-9 rounded-[14px] gap-6 hover:shadow-box-or transition-all duration-500">
                  <h3 className="text-[16px] text-black font-normal leading-[120%] sm:leading-[150%] whitespace-pre-line">
                    {data?.mainEntityList[0]?.title}
                  </h3>
                  <p className="text-[12px] text-black font-normal leading-[120%] sm:leading-[150%] whitespace-pre-line">
                    {data?.mainEntityList[0]?.detail}
                  </p>
                </div>
                {/* B */}
                <div className="flex flex-col bg-white w-[220px] p-[18px] rounded-[14px] gap-6 hover:shadow-box-or transition-all duration-500">
                  <h3 className="text-[16px] text-black font-normal leading-[120%] sm:leading-[150%] whitespace-pre-line">
                    {data?.mainEntityList[1]?.title}
                  </h3>
                  <p className="text-[12px] text-black font-normal leading-[120%] sm:leading-[150%] whitespace-pre-line">
                    {data?.mainEntityList[1]?.detail}
                  </p>
                </div>
              </div>
              {/* 2 */}
              <div className="flex flex-col items-end col-span-2 w-full h-full gap-6 pt-[50px]">
                {/* T */}
                <div className="flex justify-center w-full shadow-box-or">
                  <Image
                    quality={100}
                    className="object-contain object-center w-full h-full rounded-[14px]"
                    classNames={{ wrapper: 'object-contain w-full h-full rounded-[14px]' }}
                    radius="none"
                    src={data?.mainEntityImage?.url}
                    placeholder="blur"
                    alt={data?.mainEntityImage?.alt}
                    title={data?.mainEntityImage?.alt}
                    width="100%"
                    height="100%"
                  />
                </div>
                {/* B */}
                <div className="flex justify-end items-center pr-6">
                  <div className="flex flex-col justify-center items-center bg-white w-[227px] h-[227px] p-[18px] rounded-[14px] gap-6">
                    <h3 className="text-[16px] text-black font-normal leading-[120%] sm:leading-[150%] text-center whitespace-pre-line">
                      {data?.mainEntityList[2]?.title}
                    </h3>
                  </div>
                </div>
              </div>
              {/* 3 */}
              <div className="flex flex-col col-span-1 w-full h-full gap-6">
                {/* T */}
                <div className="flex flex-col justify-center items-center bg-white w-[227px] h-[227px] p-[18px] rounded-[14px] gap-6 hover:shadow-box-or transition-all duration-500">
                  <h3 className="text-[16px] text-black font-normal leading-[120%] sm:leading-[150%] text-center whitespace-pre-line">
                    {data?.mainEntityList[3]?.title}
                  </h3>
                </div>
                {/* B */}
                <div className="flex flex-col bg-white w-full p-9 rounded-[14px] gap-6 hover:shadow-box-or transition-all duration-500">
                  <h3 className="text-[16px] text-black font-normal leading-[120%] sm:leading-[150%]">
                    {data?.mainEntityList[4]?.title}
                  </h3>
                  <p className="text-[12px] text-black font-normal leading-[120%] sm:leading-[150%]">
                    {data?.mainEntityList[4]?.detail}
                  </p>
                </div>
              </div>
            </div>
            {/* Mobile */}
            <div className="grid lg:hidden grid-cols-2 w-full sm:w-[592px] gap-3 sm:gap-4">
              {/* 1 */}
              <div className="flex flex-col  w-full h-full gap-4">
                {/* T */}
                <div className="flex flex-col bg-white w-full p-[18px] rounded-[14px] gap-4 hover:shadow-box-or transition-all duration-500">
                  <h3 className="text-[14px] text-black font-semibold leading-[120%]  whitespace-pre-line">
                    {data?.mainEntityList[0]?.title}
                  </h3>
                  <p className="text-[12px] text-black font-normal leading-[120%]  whitespace-pre-line">
                    {data?.mainEntityList[0]?.detail}
                  </p>
                </div>
                <div className="flex flex-col justify-center items-center bg-white p-[18px] rounded-[14px] gap-4 hover:shadow-box-or transition-all duration-500">
                  <h3 className="text-[14px] text-black font-semibold leading-[120%]  text-center whitespace-pre-line">
                    {data?.mainEntityList[3]?.title}
                  </h3>
                </div>
                {/* B */}
                <div className="flex flex-col bg-white p-[18px] rounded-[14px] gap-4 hover:shadow-box-or transition-all duration-500">
                  <h3 className="text-[14px] text-black font-semibold leading-[120%]  whitespace-pre-line">
                    {data?.mainEntityList[1]?.title}
                  </h3>
                  <p className="text-[12px] text-black font-normal leading-[120%] whitespace-pre-line">
                    {data?.mainEntityList[1]?.detail}
                  </p>
                </div>
              </div>
              {/* 2 */}
              <div className="flex flex-col w-full h-full gap-4">
                <div className="flex justify-end items-center">
                  <div className="flex flex-col justify-center items-center bg-white w-full p-[18px] rounded-[14px] gap-4">
                    <h3 className="text-[14px] text-black font-semibold leading-[120%] text-center whitespace-pre-line">
                      {data?.mainEntityList[2]?.title}
                    </h3>
                  </div>
                </div>
                {/* T */}
                <div className="flex justify-center w-full shadow-box-or">
                  <Image
                    quality={100}
                    className="object-contain object-center w-full h-full rounded-[14px]"
                    classNames={{ wrapper: 'object-contain w-full h-full rounded-[14px]' }}
                    radius="none"
                    src={data?.mainEntityImage?.url}
                    placeholder="blur"
                    alt={data?.mainEntityImage?.alt}
                    title={data?.mainEntityImage?.alt}
                    width="100%"
                    height="100%"
                  />
                </div>
                {/* B */}
       
                <div className="flex flex-col bg-white w-full p-[18px] rounded-[14px] gap-4 hover:shadow-box-or transition-all duration-500">
                  <h3 className="text-[14px] text-black font-semibold leading-[120%]">
                    {data?.mainEntityList[4]?.title}
                  </h3>
                  <p className="text-[12px] text-black font-normal leading-[120%]">
                    {data?.mainEntityList[4]?.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

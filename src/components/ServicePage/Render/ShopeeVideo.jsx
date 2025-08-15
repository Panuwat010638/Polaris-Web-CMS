'use client'
import Media from '../../Media/Media'

export default function ShopeeVideo({ between, right, left }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[44px] sm:pb-[80px] lg:pb-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-5 w-full sm:w-[592px] lg:w-full h-full gap-6">
            {/* L */}
            <div className="flex flex-col justify-center items-center w-full lg:h-full gap-6 sm:gap-8 lg:gap-12 lg:col-span-2">
              <h3 className="text-[24px] lg:text-[32px] text-[#1F0812] font-semibold leading-[100%] text-center whitespace-pre-line">
                {left?.header}
              </h3>
              <Media
                src={left?.media}
                mute={true}
                mainClassname={'flex justify-center items-center w-full h-full lg:h-[670px] overflow-hidden'}
                videoClassname={'flex justify-center items-center w-full h-full object-cover'}
                imageClassname={'w-full h-full object-cover object-center'}
                heroUiClassname={'w-full h-full object-cover object-center'}
              />
              <div className="flex flex-col items-center w-full gap-4">
                <p className="font-montserrat text-[16px] text-[#1F0812] font-normal leading-[150%]">
                  {left?.detail}
                </p>
              </div>
            </div>
            {/* Mid */}
            <div className="flex flex-col justify-center items-center w-full h-full lg:col-span-1">
              <span className="text-[16px] lg:text-[32px] text-[#1F0812] font-normal leading-[100%] text-center whitespace-pre-line">
                {between}
              </span>
            </div>
            {/* R */}
            <div className="flex flex-col justify-center items-center w-full lg:h-full gap-6 sm:gap-8 lg:gap-12 lg:col-span-2">
              <h3 className="text-[24px] lg:text-[32px] text-[#1F0812] font-semibold leading-[100%] text-center whitespace-pre-line">
                {right?.header}
              </h3>
              <Media
                src={right?.media}
                mute={true}
                mainClassname={'flex justify-center items-center w-full h-full lg:h-[670px] overflow-hidden'}
                videoClassname={'flex justify-center items-center w-full h-full object-cover'}
                imageClassname={'w-full h-full object-cover object-center'}
                heroUiClassname={'w-full h-full object-cover object-center'}
              />
              <div className="flex flex-col items-center w-full gap-4">
                <p className="font-montserrat text-[16px] text-[#1F0812] font-normal leading-[150%]">
                  {right?.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

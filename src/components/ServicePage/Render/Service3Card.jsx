'use client'
import Media from '../../Media/Media'

export default function Service3Card({ content }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[44px] sm:pb-[80px] lg:pb-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 w-full sm:w-[592px] lg:w-full h-full gap-6 lg:gap-8">
            {content?.map((item, index) => (
              <div
                key={index + item?.header}
                className="flex flex-col items-center w-full h-full gap-6 relative "
              >
                <Media
                  src={item?.media}
                  mute={true}
                  mainClassname={'flex justify-center items-center w-full h-full lg:h-[425px]'}
                  videoClassname={'flex justify-center items-center w-full h-full object-cover'}
                  imageClassname={'w-full h-full object-cover object-center'}
                  heroUiClassname={'w-full h-full object-cover'}
                />

                <div className="flex flex-col items-center w-full gap-4">
                  <div className="flex flex-col items-center justify-center w-full gap-1">
                    <h3 className="text-[16px] text-[#1F0812] font-semibold leading-[150%] text-center">
                      {item?.header}
                    </h3>
                    <svg
                      width="146"
                      height="2"
                      viewBox="0 0 146 2"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M0 1L146 1.00001" stroke="#1F0812" />
                    </svg>
                  </div>
                  <p className="text-[16px] text-[#1F0812] font-normal leading-[150%]">
                    {item?.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

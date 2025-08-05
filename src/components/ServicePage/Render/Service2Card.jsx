'use client'
import Media from '../Media/Media'

export default function Service2Card({ header, detail, media1, media2 }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-10 pb-[44px] sm:pb-[80px] lg:pb-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="flex flex-col justify-center items-center w-full sm:w-[592px] lg:w-full h-full ">
            <b className="block lg:hidden text-[24px] text-[#1F0812] font-semibold leading-[150%] text-center">
              {header}
            </b>
            <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-4 lg:gap-8">
              <Media
                src={media1}
                mute={true}
                mainClassname={'flex justify-center items-center w-full h-full'}
                videoClassname={'flex justify-center items-center w-full h-full'}
                imageClassname={'w-full h-full object-cover object-center'}
                heroUiClassname={'w-full h-full object-cover object-center'}
              />
              <Media
                src={media2}
                mute={true}
                mainClassname={'flex justify-center items-center w-full h-full'}
                videoClassname={'flex justify-center items-center w-full h-full'}
                imageClassname={'w-full h-full object-cover object-center'}
                heroUiClassname={'w-full h-full object-cover object-center'}
              />
            </div>
    
            <div className="hidden lg:flex w-full items-center gap-10">
              {/* Header */}
              <div className="flex w-full lg:w-[250px]">
                <h3 className="text-[16px] text-[#1F0812] font-semibold leading-[150%]">
                  {header}
                </h3>
                <p className="text-[16px] text-[#1F0812] font-normal leading-[150%]">{detail}</p>
              </div>
            </div>
            <span className="block lg:hidden text-[16px] text-[#1F0812] font-normal leading-[150%] text-center">
              {detail}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

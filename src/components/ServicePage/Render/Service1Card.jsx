'use client'
import Media from '../../Media/Media'

export default function Service1Card({ header, detail, media }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[44px] sm:pb-[80px] lg:pb-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="flex flex-col justify-center items-center w-full sm:w-[592px] lg:w-full h-full gap-4">
            <b className="block lg:hidden text-[24px] text-[#1F0812] font-semibold leading-[150%] text-center z-10 relative">
              {header}
            </b>
            <div className="relative w-full">
              <Media
                src={media}
                mute={true}
                mainClassname={'flex justify-center items-center w-full h-full overflow-hidden relative'}
                videoClassname={'flex justify-center items-center w-full h-full object-cover'}
                imageClassname={'w-full h-full object-contain object-center'}
                heroUiClassname={'w-full h-full object-contain object-center'}
              />
            </div>
            <div className="hidden lg:flex w-full items-center gap-10 z-10 relative">
              {/* Header */}
              <div className="flex w-full ">
                <h3 className="lg:w-[250px] text-[16px] text-[#1F0812] font-semibold leading-[150%] ">
                  {header}
                </h3>
                <p className="text-[16px] text-[#1F0812] font-normal leading-[150%]">{detail}</p>
              </div>
            </div>
            <span className="block lg:hidden text-[16px] text-[#1F0812] font-normal leading-[150%] text-center z-10 relative">
              {detail}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

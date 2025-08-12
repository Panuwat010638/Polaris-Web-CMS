'use client'
import { Image } from '@heroui/react'
import bgOr from '../../../public/assets/Images/AboutPage/bgOr.png'
import { AnimateInView, StaggerContainer, StaggerItem } from '../animations'

export default function AboutPageSec04({ data }) {
  return (
    <section className='bg-cover bg-no-repeat bg-center'
      style={{
        backgroundImage: `url(${bgOr?.src})`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 xl:px-12 py-[44px] sm:py-[80px] lg:py-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="flex flex-col items-center w-full sm:w-[592px] lg:w-full gap-8 sm:gap-12 lg:gap-[64px] xl:gap-[72px]">
            {/* Header */}
            <AnimateInView 
              className="flex flex-col justify-center w-full gap-8 lg:gap-12"
              direction="up"
              delay={0.1}
              duration={0.8}
            >
              <h2 className=" text-[36px] sm:text-[48px] lg:text-[60px] text-black font-semibold whitespace-pre-line leading-[100%]">
                {data?.OrganizationHeader}
              </h2>
              <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-black font-normal leading-[180%] xl:whitespace-pre-line">
                {data?.OrganizationDetail}
              </p>
            </AnimateInView>
            
            {/* Slide Image */}
            <StaggerContainer 
              className="flex lg:grid lg:grid-cols-3 w-full lg:w-[770px] gap-5 overflow-x-scroll lg:overflow-x-visible snap-x lg:snap-none scrollbar-hide snap-mandatory"
              delayChildren={0.4}
              staggerDelay={0.15}
            >
              {data?.listOrganization?.map((item, index) => (
                <StaggerItem 
                  key={index + ' ' + item?.name} 
                  className="flex flex-col w-full min-w-[240px] lg:min-w-min gap-4 snap-center"
                  direction="up"
                  distance={40}
                >
                  {/* Image */}
                  <div className="flex justify-center items-center w-full h-[240px]">
                    <Image
                      quality={100}
                      className="object-cover object-center w-full h-full"
                      classNames={{ wrapper: 'object-contain w-full h-full' }}
                      radius="none"
                      src={item?.image?.url}
                      placeholder="blur"
                      alt={item?.image?.alt ? item?.image?.alt : 'item?.name'}
                      title={item?.image?.alt ? item?.image?.alt : 'item?.name'}
                      width="100%"
                      height="100%"
                    />
                  </div>
                  {/* Text */}
                  <div className="flex flex-col w-full gap-2">
                    <h3 className="font-instrument text-[20px] text-black font-normal leading-[125%]">
                      {item?.name}
                    </h3>
                    <h4 className="font-instrument text-[20px] text-[#767676] font-normal leading-[125%]">
                      {item?.role}
                    </h4>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}

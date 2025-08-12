'use client'
import Media from '../Media/Media'
import { AnimateInView, StaggerContainer, StaggerItem } from '../animations'

export default function HomePageSec07({ data }) {
  return (
    <section className="bg-[#000000] mt-[40px] lg:mt-[120px] xl:mt-[160px]">
      <div className="max-w-7xl 3xl:max-w-[1440px] mx-auto">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="flex flex-col lg:flex-row justify-center w-full sm:w-[592px] lg:w-full h-full overflow-hidden">
            {/* L */}
            <AnimateInView 
              className="flex flex-col justify-center gap-3 w-full lg:w-[calc(100%-720px)] xl:w-[calc(100%-840px)] py-[72px] lg:py-0 px-6 xl:px-0"
              direction="left"
              delay={0.2}
            >
              <h2 className="text-[40px] lg:text-[36px] xl:text-[48px] text-white font-medium whitespace-pre-line leading-[110%] uppercase">
                {data?.ARTHeader}
              </h2>
              <svg
                width="107"
                height="7"
                viewBox="0 0 107 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="107" y1="3.5" y2="3.5" stroke="#00FDBB" strokeWidth="7" />
              </svg>
              <h3 className="text-[40px] lg:text-[36px] xl:text-[48px] text-[#D068F3] font-semibold whitespace-pre-line leading-[105%]">
                {data?.ARTHeaderHighlight}
              </h3>
            </AnimateInView>
            
            {/* R */}
            <StaggerContainer 
              className="flex w-full lg:w-[720px] xl:w-[840px] h-[300px] sm:h-[480px] lg:h-[584px] xl:h-[680px]"
              delayChildren={0.4}
              staggerDelay={0.2}
            >
              {/* 1 */}
              <StaggerItem 
                className="w-1/2 h-full"
                direction="up"
                distance={60}
              >
                <Media
                  src={data?.ARTMedia1}
                  mute={true}
                  mainClassname={'flex justify-center items-center w-full h-full overflow-hidden'}
                  videoClassname={'w-full h-full object-cover'}
                  imageClassname={'w-full h-full object-cover object-center'}
                  heroUiClassname={'w-full h-full object-cover object-center'}
                />
              </StaggerItem>
              
              {/* 2 */}
              <StaggerItem 
                className="w-1/2 h-full"
                direction="up"
                distance={80}
              >
                <Media
                  src={data?.ARTMedia2}
                  mute={true}
                  mainClassname={'flex justify-center items-center w-full h-full overflow-hidden'}
                  videoClassname={'w-full h-full object-cover'}
                  imageClassname={'w-full h-full object-cover object-center'}
                  heroUiClassname={'w-full h-full object-cover object-center'}
                />
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}

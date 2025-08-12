'use client'
import ConvertGoogleMapIframe from './Convert'
import { AnimateInView, StaggerContainer, StaggerItem } from '../animations'

export default function ContactPageContent({ data, social }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto xl:px-10 pb-[64px] lg:pb-[100px] xl:pb-[136px]">
        <div className="flex flex-col justify-center items-center w-full h-full">
          {/* Content */}
          <div className="flex flex-col justify-center items-start w-full sm:w-[592px] lg:w-full h-full gap-[36px] lg:gap-[64px]">
            {/* Header */}
            <AnimateInView 
              className="px-6 xl:px-0 flex items-center w-full gap-6 lg:gap-9"
              direction="up"
              delay={0.1}
              duration={0.8}
            >
              <h2 className="font-montserrat text-[32px] sm:text-[42px] xl:text-[50px] text-black font-bold italic leading-[100%]">
                {data?.headerContact}
              </h2>
              <svg
                width="41"
                height="37"
                viewBox="0 0 41 37"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 18.7544L32 18.7544"
                  stroke="black"
                  strokeWidth="5"
                  strokeLinecap="square"
                  strokeLinejoin="round"
                />
                <path
                  d="M22.8438 4L37.5981 18.5L22.8438 33"
                  stroke="black"
                  strokeWidth="5"
                  strokeLinecap="square"
                  strokeLinejoin="round"
                />
              </svg>
            </AnimateInView>
            
            {/* Social */}
            <StaggerContainer 
              className="px-6 xl:px-0 grid grid-cols-1 lg:grid-cols-3 w-full gap-4 sm:gap-6 lg:gap-0"
              delayChildren={0.3}
              staggerDelay={0.15}
            >
              {/* 1 - Office */}
              <StaggerItem 
                className="flex flex-col items-center lg:items-start w-full bg-[#F3F5F7] lg:bg-transparent lg:border-r-[2px] border-black gap-4 sm:gap-6 lg:gap-7 p-6 lg:p-0 lg:pr-[64px]"
                direction="up"
                distance={30}
              >
                <svg
                  className="block lg:hidden"
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M26.6663 16V24C26.6663 26.9455 24.2785 29.3333 21.333 29.3333H10.6663C7.72082 29.3333 5.33301 26.9455 5.33301 24V16"
                    stroke="#141718"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22.3586 2.66699H9.64195C7.21881 2.66699 5.0398 4.32667 4.13987 6.85772L3.12922 9.70016C2.82329 10.5606 2.61182 11.4813 2.83496 12.3668C3.36342 14.464 5.07793 16.0003 7.11139 16.0003C9.56598 16.0003 11.5558 13.7617 11.5558 11.0003C11.5558 13.7617 13.5457 16.0003 16.0003 16.0003C18.4549 16.0003 20.4447 13.7617 20.4447 11.0003C20.4447 13.7617 22.4346 16.0003 24.8892 16.0003C26.9226 16.0003 28.6371 14.464 29.1656 12.3668C29.3887 11.4813 29.1773 10.5606 28.8713 9.70016L27.8607 6.85772C26.9608 4.32666 24.7817 2.66699 22.3586 2.66699Z"
                    stroke="#141718"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 25.333C12 23.1239 13.7909 21.333 16 21.333C18.2091 21.333 20 23.1239 20 25.333V29.333H12V25.333Z"
                    stroke="#141718"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>

                <h2 className="text-[16px] lg:text-[24px] text-black font-normal leading-[125%]">
                  OFFICE
                </h2>
                <p className="text-[16px] sm:text-[18px] lg:text-[20px] text-black font-normal leading-[125%] text-center lg:text-start">
                  {data?.location}
                </p>
              </StaggerItem>
              
              {/* 2 - Contact */}
              <StaggerItem 
                className="flex flex-col w-full items-center lg:items-start bg-[#F3F5F7] lg:bg-transparent lg:border-r-[2px] border-black gap-4 sm:gap-6 lg:gap-7 p-6 lg:p-0  lg:px-[48px]"
                direction="up"
                distance={30}
              >
                <svg
                  className="block lg:hidden"
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M28 25.3333V23.1388C28 22.0483 27.3361 21.0678 26.3237 20.6628L23.6115 19.5779C22.3238 19.0629 20.8563 19.6208 20.236 20.8613L20 21.3333C20 21.3333 16.6667 20.6667 14 18C11.3333 15.3333 10.6667 12 10.6667 12L11.1387 11.764C12.3792 11.1437 12.9371 9.67618 12.4221 8.38848L11.3372 5.67629C10.9322 4.66387 9.95166 4 8.86125 4H6.66667C5.19391 4 4 5.19391 4 6.66667C4 18.4487 13.5513 28 25.3333 28C26.8061 28 28 26.8061 28 25.3333Z"
                    stroke="#141718"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>

                <h2 className="text-[16px] lg:text-[24px] text-black font-normal leading-[125%]">
                  CONTACT
                </h2>
                <div className="flex flex-col items-center lg:items-start gap-2">
                  {data?.ListContact?.map((item, index) => (
                    <a
                      key={index + 1}
                      href={'tel:' + item?.url}
                      target="_blank"
                      className={`${item?.status == true ? 'inline' : 'hidden'} w-fit text-[14px] sm:text-[18px] lg:text-[20px] text-black font-normal leading-[100%] pb-[2px] border-b-[1px] border-black`}
                    >
                      {item?.label}
                    </a>
                  ))}
                  {data?.ListEmail?.map((item, index) => (
                    <a
                      key={index + data?.ListContact?.length}
                      target="_blank"
                      href={'mailto:' + item?.url}
                      className={`${item?.status == true ? ' inline' : 'hidden'} w-fit text-[14px] sm:text-[18px] lg:text-[20px] text-black font-normal leading-[100%] pb-[2px] border-b-[1px] border-black`}
                    >
                      {item?.label}
                    </a>
                  ))}
                </div>
              </StaggerItem>
              
              {/* 3 - Social */}
              <StaggerItem 
                className="flex flex-col w-full items-center lg:items-start bg-[#F3F5F7] lg:bg-transparent gap-4 sm:gap-6 lg:gap-7 lg:pl-[64px] p-6 lg:p-0"
                direction="up"
                distance={30}
              >
                <svg
                  className="block lg:hidden"
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.00033 10.6667L13.0419 14.0277C14.8334 15.222 17.1673 15.222 18.9587 14.0277L24.0003 10.6667M8.00033 28H24.0003C26.9458 28 29.3337 25.6122 29.3337 22.6667V9.33333C29.3337 6.38781 26.9458 4 24.0003 4H8.00033C5.05481 4 2.66699 6.38781 2.66699 9.33333V22.6667C2.66699 25.6122 5.05481 28 8.00033 28Z"
                    stroke="#141718"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <h2 className="text-[16px] lg:text-[24px] text-black font-normal leading-[125%]">
                  SOCIAL
                </h2>
                <div className="flex flex-col items-center lg:items-start gap-2">
                  {/* Facebook */}
                  <a
                    href={social?.facebook}
                    target="_blank"
                    className={`${social?.facebookCheckbox ? ' inline' : 'hidden'} w-fit text-[16px] sm:text-[18px] lg:text-[20px] text-black font-normal leading-[100%] pb-[2px] border-b-[1px] border-black`}
                  >
                    Facebook
                  </a>
                  {/* Instagram */}
                  <a
                    href={social?.instagram}
                    target="_blank"
                    className={`${social?.instagramCheckbox ? 'inline' : 'hidden'} w-fit text-[16px] sm:text-[18px] lg:text-[20px] text-black font-normal leading-[100%] pb-[2px] border-b-[1px] border-black`}
                  >
                    Instagram
                  </a>
                  {/* Line */}
                  <a
                    href={social?.line}
                    target="_blank"
                    className={`${social?.lineCheckbox ? 'inline' : 'hidden'} w-fit text-[16px] sm:text-[18px] lg:text-[20px] text-black font-normal leading-[100%] pb-[2px] border-b-[1px] border-black`}
                  >
                    Line
                  </a>
                </div>
              </StaggerItem>
            </StaggerContainer>
            
            {/* Map */}
            <AnimateInView 
              className="flex justify-center items-center w-full"
              direction="up"
              delay={0.8}
              duration={0.8}
            >
              <ConvertGoogleMapIframe
                className="flex justify-center items-center min-w-max sm:min-w-min w-screen sm:w-full h-[270px] sm:h-[404px]"
                src={data?.map}
              />
            </AnimateInView>
            
            {/* Caption */}
            <AnimateInView 
              className="px-6 xl:px-0 flex w-full"
              direction="up"
              delay={1.0}
              duration={0.6}
            >
              <h2 className="text-[32px] sm:text-[36px] lg:text-[40px] text-black font-semibold leading-[125%] text-center lg:text-start">
                {data?.caption}
              </h2>
            </AnimateInView>
          </div>
        </div>
      </div>
    </section>
  )
}

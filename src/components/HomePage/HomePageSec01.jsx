'use client'
import { Image } from '@heroui/image'
import banner from '../../../public/assets/Images/Home/banner.png'
import Link from 'next/link'
import { useLocale } from 'next-intl'

export default function HomePageSec01({ data }) {
  const locale = useLocale()
  return (
    <section className="bg-[#ECEEED]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-5 2xl:px-0 py-[20px]">
        <div className="flex flex-col justify-center items-center w-full h-full rounded-[16px] lg:rounded-[40px]">
          {/* Banner */}
          <div
            className="flex justify-center items-end lg:items-center w-full h-[760px] lg:h-full rounded-[16px] lg:rounded-[40px] px-4 lg:px-0 bg-cover bg-center bg-no-repeat "
            style={{
              backgroundImage: `url(${banner?.src})`,
            }}
          >
            <div className="flex justify-end lg:justify-start lg:grid lg:grid-cols-3 w-full sm:w-[592px] lg:w-full gap-4   lg:pt-[90px]">
              {/* L */}
              <div className="hidden lg:flex justify-center items-center lg:w-full h-full rounded-[16px] lg:rounded-[40px] lg:col-span-1 lg:pl-[20px] lg:pb-[20px]">
                <Image
                  quality={100}
                  className="object-cover object-center w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]"
                  classNames={{
                    wrapper:
                      'object-cover w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]',
                  }}
                  radius="none"
                  src={data?.banner[0]?.image?.r2Urls?.original}
                  placeholder="blur"
                  alt={data?.banner[0]?.image?.alt ? data?.banner[0]?.image?.alt : 'POLARISlogo'}
                  title={data?.banner[0]?.image?.alt ? data?.banner[0]?.image?.alt : 'POLARISlogo'}
                  width="100%"
                  height="100%"
                />
              </div>
              {/* R */}
              <div className="lg:col-span-2  flex flex-col justify-end lg:justify-between w-full gap-4 pb-[24px] lg:pb-0">
                <div className=" lg:grid lg:grid-cols-4 w-full gap-4 lg:h-[calc(100%-152px)]">
                  {/* 1 */}
                  <div className="hidden lg:flex justify-center items-center lg:w-full rounded-[16px] lg:rounded-[40px] lg:col-span-1">
                    <Image
                      quality={100}
                      className="object-cover object-center w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]"
                      classNames={{
                        wrapper:
                          'object-cover w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]',
                      }}
                      radius="none"
                      src={data?.banner[0]?.image?.r2Urls?.original}
                      placeholder="blur"
                      alt={data?.banner[0]?.image?.alt ? data?.banner[0]?.image?.alt : 'POLARISlogo'}
                      title={data?.banner[0]?.image?.alt ? data?.banner[0]?.image?.alt : 'POLARISlogo'}
                      width="100%"
                      height="100%"
                    />
                  </div>
                  {/* 2 */}
                  <div className="lg:col-span-3 flex flex-col gap-4 w-full">
                    <div className="hidden lg:grid lg:grid-cols-3 w-full gap-4">
                      <div className="hidden lg:flex justify-center items-center lg:w-full rounded-[16px] lg:rounded-[40px] lg:col-span-1">
                        <Image
                          quality={100}
                          className="object-cover object-center w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]"
                          classNames={{
                            wrapper:
                              'object-cover w-full h-full rounded-[16px] sm:rounded-[24px] lg:rounded-[40px]',
                          }}
                          radius="none"
                          src={data?.banner[2]?.image?.r2Urls?.original}
                          placeholder="blur"
                          alt={
                            data?.banner[2]?.image?.alt ? data?.banner[2]?.image?.alt : 'POLARISlogo'
                          }
                          title={
                            data?.banner[2]?.image?.alt ? data?.banner[2]?.image?.alt : 'POLARISlogo'
                          }
                          width="100%"
                          height="100%"
                        />
                      </div>
                    </div>
                    {/* Text */}
                    <div className="flex flex-col justify-center items-center lg:items-start w-full gap-4 lg:pr-[20px]">
                      <h1 className="text-[24px] sm:text-[36px] lg:text-[48px] xl: text-white font-bold leading-[125%] whitespace-pre-line lg:whitespace-normal text-center lg:text-start">
                        {data?.HeaderBanner}
                      </h1>
                      <p className="text-[16px] sm:text-[20px] xl:text-[24px] text-white font-normal leading-[150%] text-center lg:text-start">
                        {data?.detailBanner}
                      </p>
                    </div>
                  </div>
                </div>
                {/* Button */}
                <div className="flex justify-center lg:justify-end items-center lg:items-end w-full h-[136px] relative">
                  <div className="flex justify-center items-center lg:pl-[40px] lg:pt-[40px] lg:bg-[#ECEEED] rounded-[40px_0px_0px_0px] relative">
                    <Link
                      href={`/${locale}${data?.ButtonBanner?.url}`}
                      className="text-[#4A431B] text-[20px] font-bold leading-[125%] flex justify-center items-center w-[240px] h-[50px] bg-[#EFDE81] rounded-[40px]"
                    >
                      {data?.ButtonBanner?.title}
                    </Link>
                    <div
              className="w-[50px] h-[50px] hidden lg:block bg-[#ECEEED] rotate-180 absolute bottom-0 left-[-50px] z-[1]"
              style={{
                mask: 'radial-gradient(circle 100px at 100% 100%, transparent 49px, black 50px)',
                WebkitMask:
                  'radial-gradient(circle 100px at 100% 100%, transparent 49px, black 50px)',
              }}
            />
            <div
              className="w-[50px] h-[50px] hidden lg:block bg-[#ECEEED] rotate-180 absolute top-[-50px] right-0 z-[1]"
              style={{
                mask: 'radial-gradient(circle 100px at 100% 100%, transparent 49px, black 50px)',
                WebkitMask:
                  'radial-gradient(circle 100px at 100% 100%, transparent 49px, black 50px)',
              }}
            />
            
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

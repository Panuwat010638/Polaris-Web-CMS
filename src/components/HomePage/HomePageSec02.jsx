'use client'
import { Image } from '@heroui/image'
import Marquee from 'react-fast-marquee'

export default function HomePageSec02({data}) {
  return (
    <section className="bg-[#ECEEED] overflow-hidden">
      <div className="max-w-full mx-auto py-[56px] sm:py-[64px] z-10">
        <div className="flex flex-col justify-center items-center w-full">
          <div className="flex w-full">
            {/* Logo Marquee */}
            {data?.LogoSlide && data.LogoSlide.length > 0 && (
              <Marquee speed={50} gradient={false} pauseOnHover={true}>
                {data.LogoSlide.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center mr-6 lg:mr-[60px] h-[100px]"
                  >
                    <Image
                      src={item.image?.r2Urls?.original}
                      alt={`Partner Logo ${index + 1}`}
                      className="w-full h-full object-contain"
                      classNames={{
                        wrapper: 'object-contain w-full h-full',
                      }}
                      radius="none"
                    />
                  </div>
                ))}
                {data.LogoSlide.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center mr-6 lg:mr-[60px] h-[100px]"
                  >
                    <Image
                      src={item.image?.r2Urls?.original}
                      alt={`Partner Logo ${index + 1}`}
                      className="w-full h-full object-contain"
                      classNames={{
                        wrapper: 'object-contain w-full h-full',
                      }}
                      radius="none"
                    />
                  </div>
                ))}
                {data.LogoSlide.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center mr-6 lg:mr-[60px] h-[100px]"
                  >
                    <Image
                      src={item.image?.r2Urls?.original}
                      alt={`Partner Logo ${index + 1}`}
                      className="w-full h-full object-contain"
                      classNames={{
                        wrapper: 'object-contain w-full h-full',
                      }}
                      radius="none"
                    />
                  </div>
                ))}
                {data.LogoSlide.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center mr-6 lg:mr-[60px] h-[100px]"
                  >
                    <Image
                      src={item.image?.r2Urls?.original}
                      alt={`Partner Logo ${index + 1}`}
                      className="w-full h-full object-contain"
                      classNames={{
                        wrapper: 'object-contain w-full h-full',
                      }}
                      radius="none"
                    />
                  </div>
                ))}
              </Marquee>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

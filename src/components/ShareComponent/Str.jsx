'use client'
import { Image } from '@heroui/image'
export default function Str({ data }) {
  return (
    <section className="bg-[#ECEEED]">
      <div className="max-w-6xl mx-auto px-4 xl:px-0 pb-[48px]">
        <div className="flex flex-col justify-center items-center w-full h-full gap-4">
          {/* Content */}
          <ul className="grid grid-cols-1 lg:grid-cols-3 w-full sm:w-[592px] lg:w-full gap-6 lg:gap-[32px] p-6 lg:p-[36px] bg-[#E2E7E5] rounded-[24px]">
            {data?.list?.map((item, index) => (
              <li key={index} className="flex flex-col gap-4 items-center lg:items-start w-full">
                <div className="flex justify-center items-center w-[48px] h-[48px]">
                  <Image
                    quality={100}
                    className="object-contain object-center w-full h-[67px]"
                    classNames={{ wrapper: 'object-contain w-full h-[67px]' }}
                    radius="none"
                    src={item?.svg?.r2Urls?.original}
                    placeholder="blur"
                    alt={item?.svg?.alt ? item?.svg?.alt : 'POLARISlogo'}
                    title={item?.svg?.alt ? item?.svg?.alt : 'POLARISlogo'}
                    width="100%"
                    height="100%"
                  />
                </div>
                <h3 className="text-[20px] text-[#14402F] font-bold leading-[125%] text-center lg:text-start">
                  {item?.title}
                </h3>
                <p className="text-[16px] text-[#434745] font-normal leading-[135%] sm:whitespace-pre-line text-center lg:text-start">
                  {item?.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

'use client'
import bg from "../../../../public/assets/Images/Service/bg.png"
import { AnimateInView } from '../../animations'

export default function ServiceSlugPageSec03({data}) {
  return (
    <section className='bg-cover bg-no-repeat bg-center'
      style={{
        backgroundImage: `url(${bg?.src})`,
      }}>
      <div className="max-w-7xl mx-auto px-6 xl:px-12 py-[44px] sm:py-[80px] lg:py-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center">
          <AnimateInView 
            direction="up"
            delay={0.2}
            duration={0.8}
          >
            <h2 className="text-[32px] sm:text-[36px] lg:text-[40px] text-white font-semibold leading-[150%] text-center">
                {data?.caption}
            </h2>
          </AnimateInView>
        </div>
      </div>
    </section>
  )
}

'use client'
import { Image } from '@heroui/react'
import Link from 'next/link'
import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import Media from '../Media/Media'
import { AnimateInView } from '../animations'

const StoryCard = ({ story }) => {
  return (
    <motion.div
      className="relative w-[286px] lg:w-[460px] h-[394px] lg:h-[634px] flex-shrink-0 overflow-hidden shadow-xl group"
      whileHover={{
        y: -8,
        transition: {
          type: 'spring',
          stiffness: 300,
        },
      }}
    >
      <Media
        src={story?.media}
        mute={true}
        mainClassname={
          'flex justify-center items-center absolute inset-0 w-full h-full overflow-hidden relative pointer-events-none'
        }
        videoClassname={'flex justify-center items-center w-full h-full object-cover'}
        imageClassname={'w-full h-full object-cover object-center'}
        heroUiClassname={'w-full h-full object-cover object-center'}
      />
    </motion.div>
  )
}

// Separate Carousel Component
const ServiceCarousel = ({ item, index }) => {
  const trackRef = useRef(null)
  const containerRef = useRef(null)
  const [dragConstraint, setDragConstraint] = useState(0)

  useEffect(() => {
    const calculateConstraints = () => {
      if (containerRef.current && trackRef.current) {
        const containerWidth = containerRef.current.offsetWidth
        const trackWidth = trackRef.current.scrollWidth
        const constraint = containerWidth - trackWidth
        setDragConstraint(constraint < 0 ? constraint : 0)
      }
    }

    calculateConstraints()
    window.addEventListener('resize', calculateConstraints)
    return () => window.removeEventListener('resize', calculateConstraints)
  }, [item?.mediaList])

  return (
    <motion.div
      ref={containerRef}
      className="overflow-hidden cursor-grab"
      whileTap={{
        cursor: 'grabbing',
      }}
    >
      <motion.div
        ref={trackRef}
        className="flex gap-6"
        drag="x"
        dragConstraints={{
          right: 0,
          left: dragConstraint,
        }}
        dragElastic={0.2}
        dragMomentum={false}
      >
        {item?.mediaList?.map((story, storyIndex) => (
          <StoryCard key={`${index}-${storyIndex}-${story.id}`} story={story} />
        ))}
      </motion.div>
    </motion.div>
  )
}

export default function ServicePageSec02({ services }) {
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[48px] sm:pb-[64px] lg:pb-[100px] ">
        <div className="flex flex-col w-full h-full justify-center items-center">
          {/* Content */}
          <div className="flex flex-col justify-center w-full gap-8 lg:gap-12">
            <AnimateInView 
              direction="up"
              delay={0.1}
              duration={0.6}
            >
              <h2 className="text-[24px] sm:text-[28px] lg:text-[32px] text-black font-semibold leading-[100%]">
                {`Our Services`}
              </h2>
            </AnimateInView>
            
            <div className="flex flex-col w-full gap-8 lg:gap-[60px]">
              {services?.map((item, index) => (
                <AnimateInView
                  key={index}
                  direction="up"
                  delay={0.3 + (index * 0.1)}
                  duration={0.6}
                  distance={40}
                >
                  <article className="flex flex-col w-full gap-6 sm:gap-8 lg:gap-10">
                    <div className="flex lg:hidden w-full lg:w-[500px] gap-4">
                      {/* Number */}
                      <div className="flex w-[18px] h-[18px]">
                        <b className="text-[#767676] text-[16px] font-bold leading-[110%] font-montserrat">
                          {item?.number}
                        </b>
                      </div>
                      <div className="flex flex-col w-[calc(100%-34px)] gap-1">
                        <span className="font-instrument text-[16px] text-black leading-[110%] font-semibold">
                          {item?.title}
                        </span>
                        <span className="font-instrument text-[16px] text-[#767676] leading-[110%] font-semibold">
                          {item?.subtitle}
                        </span>
                      </div>
                    </div>
                    {/* Image */}
                    <ServiceCarousel item={item} index={index} />
                    {/* Text */}
                    <div className="flex justify-between w-full gap-8">
                      {/* L */}
                      <div className="hidden lg:flex w-full lg:w-[500px] gap-4">
                        {/* Number */}
                        <div className="flex w-[18px] h-[18px]">
                          <b className="text-[#767676] text-[16px] font-bold leading-[110%] font-montserrat">
                            {item?.number}
                          </b>
                        </div>
                        <div className="flex flex-col w-[calc(100%-34px)] gap-1">
                          <h3 className="font-instrument text-[16px] text-black leading-[110%] font-semibold">
                            {item?.title}
                          </h3>
                          <p className="font-instrument text-[16px] text-[#767676] leading-[110%] font-semibold">
                            {item?.subtitle}
                          </p>
                        </div>
                      </div>
                      {/* R */}
                      <div className="flex flex-col justify-center w-full lg:w-[320px] gap-6 lg:gap-8">
                        <p className="font-instrument text-[16px] text-black leading-[110%] font-normal">
                          {item?.detail}
                        </p>
                        <Link
                          href={`/services/${item?.slug}`}
                          className="flex items-center font-instrument text-[16px] text-[#767676] leading-[110%] font-semibold"
                        >
                          See Project
                          <svg
                            className="ml-1"
                            width="13"
                            height="12"
                            viewBox="0 0 13 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M0.96 5.488H11.408L10.56 6.112L5.312 0.848H7.392L12.752 6.24L7.392 11.632H5.296L10.56 6.368L11.408 6.992H0.96V5.488Z"
                              fill="#767676"
                            />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </article>
                </AnimateInView>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

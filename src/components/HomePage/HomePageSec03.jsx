'use client'
import { Image } from '@heroui/image'
import { useState, useEffect, useRef } from 'react'
import { motion, useInView, PanInfo } from 'framer-motion'
import Media from '../Media/Media'
import Link from 'next/link'
import { AnimateInView } from '../animations'

const ChevronLeftIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
)
const ChevronRightIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
)

export default function HomePageSec03({ data }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeVideo, setActiveVideo] = useState(null)
  const [sectionInView, setSectionInView] = useState(false)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { amount: 0.3 })
  const containerRef = useRef(null)
  const cardRefs = useRef([])
  const [containerInView, setContainerInView] = useState(false)

  const isContainerInView = useInView(containerRef, {
    amount: 0.2,
    margin: '-20% 0px -20% 0px',
  })

  // Track container visibility specifically
  useEffect(() => {
    setContainerInView(isContainerInView)
  }, [isContainerInView])

  // Track section visibility
  useEffect(() => {
    setSectionInView(isInView)
  }, [isInView])

  // Initialize active video when data is available
  useEffect(() => {
    if (data?.FrontierList && data.FrontierList.length > 0) {
      setActiveVideo(data.FrontierList[0]?.media)
    }
  }, [data])

  // Set up intersection observers for cards
  useEffect(() => {
    if (!data?.FrontierList) return

    const observers = []

    cardRefs.current.forEach((cardRef, index) => {
      if (cardRef) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActiveIndex(index)
              setActiveVideo(data.FrontierList[index]?.media)
            }
          },
          {
            threshold: 0.6, // Card needs to be 60% visible to become active
            rootMargin: '-20% 0px -20% 0px', // Adjust trigger zone
          },
        )

        observer.observe(cardRef)
        observers.push(observer)
      }
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [data])

  if (!data?.FrontierList || data.FrontierList.length === 0) {
    return null
  }
  /////////////////////////////////////////////////////////////////////////////////////////////
  const [activeIndex2, setActiveIndex2] = useState(Math.floor(data.FrontierList.length / 2))
  const [isPaused, setIsPaused] = useState(false)
  const autoplayIntervalRef = useRef(null)
  const autoplayDelay = 3000
  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % data.FrontierList.length)
  }
  useEffect(() => {
    if (!isPaused) {
      autoplayIntervalRef.current = setInterval(goToNext, autoplayDelay)
    }
    return () => {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current)
      }
    }
  }, [isPaused, activeIndex])
  const changeSlide = (newIndex) => {
    const newSafeIndex = (newIndex + data.FrontierList.length) % data.FrontierList.length
    setActiveIndex2(newSafeIndex)
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current)
    }
    if (!isPaused) {
      autoplayIntervalRef.current = setInterval(goToNext, autoplayDelay)
    }
  }
  const onDragEnd = (event, info) => {
    const dragThreshold = 75
    const dragOffset = info.offset.x
    if (dragOffset > dragThreshold) {
      changeSlide(activeIndex2 - 1)
    } else if (dragOffset < -dragThreshold) {
      changeSlide(activeIndex2 + 1)
    }
  }
  return (
    <section ref={sectionRef} className="bg-transparent overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 py-[44px] sm:py-[80px] lg:py-[100px]">
        <div className="flex flex-col w-full h-full justify-center items-center gap-8 lg:gap-[100px]">
          {/* Header */}
          <div className="flex flex-col justify-center sm:items-center w-full sm:w-[592px] lg:w-full gap-4">
            {/* Top */}
            <h2 className="text-[40px] lg:text-[48px] text-black font-montserrat font-bold sm:text-center whitespace-pre-line leading-[110%]">
              {data?.FrontierHeader}
            </h2>
            {/* Bottom */}
            <p className="text-[16px] text-black font-normal leading-[125%] sm:text-center whitespace-pre-line">
              {data?.FrontierDetail}
            </p>
          </div>

          {/* Main Content Desktop*/}
          <div
            ref={containerRef}
            className="hidden flex-col lg:grid lg:grid-cols-5 gap-8 lg:gap-6 w-full items-start "
          >
            {/* Left Side - Cards */}
            <div className="flex flex-col gap-8 w-full lg:col-span-2 space-y-12 h-full lg:pt-[100px]">
              {data.FrontierList.map((item, index) => (
                <motion.div
                  key={index}
                  ref={(el) => (cardRefs.current[index] = el)}
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    transition: {
                      duration: 0.8,
                      delay: index * 0.2,
                      ease: 'easeOut',
                    },
                  }}
                  viewport={{ once: true, margin: '-10%' }}
                  className={`relative p-6 ${index % 2 == 0 ? 'bg-white/40 backdrop-blur-sm lg:left-[80px] xl:left-[140px] shadow-lg z-[60]' : ''}  rounded-2xl transition-all duration-500 ${
                    activeIndex === index
                      ? index % 2 == 0
                        ? 'ring-2 ring-[#471EFF] shadow-lg'
                        : 'ring-2 ring-[#C30EFF] shadow-lg'
                      : ''
                  }`}
                  style={{ minHeight: '200px' }}
                >
                  {/* Card Content */}
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <div className="flex pt-1">
                        <div
                          className={`flex justify-center items-center pt-1 min-w-[18px] min-h-[18px] w-[18px] h-[18px] rounded-full ${
                            index % 2 == 0 ? 'bg-[#471EFF]' : 'bg-[#C30EFF]'
                          }`}
                        />
                      </div>

                      <h3 className="text-xl lg:text-2xl font-bold text-gray-900">{item?.title}</h3>
                    </div>

                    <p className="text-gray-600 leading-relaxed">{item?.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Side - Video Container */}
            <div className="flex flex-col items-center w-full lg:col-span-3">
              {/* Video fixed position - show only when container in view */}
              {containerInView && (
                <div className="lg:fixed lg:top-[180px] xl:top-[180px] 2xl:top-[260px] lg:right-[30px] xl:right-[10%] 2xl:right-1/4 lg:z-10 lg:w-[400px] xl:w-[500px] lg:h-[560px] xl:h-[680px] flex justify-center w-full">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="relative bg-gray-100 overflow-hidden shadow-2xl w-full"
                    style={{ aspectRatio: '16/10' }}
                  >
                    {activeVideo && (
                      <motion.div
                        key={activeVideo.id || activeVideo.filename || activeIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full"
                      >
                        <Media
                          src={activeVideo}
                          mute={true}
                          videoClassname="w-full h-full object-cover"
                          mainClassname="w-full h-full"
                        />
                      </motion.div>
                    )}

                    {/* Video overlay with gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                    {/* Current card indicator */}
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-sm font-medium text-gray-700">
                        {activeIndex + 1} / {data.FrontierList.length}
                      </span>
                    </div>
                  </motion.div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile     */}
          <div className="flex flex-col lg:hidden w-screen gap-8">
            <div className="relative w-full h-[400px] sm:h-[500px] flex items-center justify-center overflow-hidden">
              <motion.div
                className="w-full h-full flex items-center justify-center relative"
                drag="x"
                dragConstraints={{
                  left: 0,
                  right: 0,
                }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
              >
                {data.FrontierList.map((card, index) => (
                  <Card
                    key={card.id}
                    card={card}
                    index={index}
                    activeIndex={activeIndex2}
                    totalCards={data.FrontierList.length}
                  />
                ))}
              </motion.div>
            </div>

            <div className="flex items-center justify-center gap-6 mt-6">
              <button
                onClick={() => changeSlide(activeIndex2 - 1)}
                className="p-2 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-700 dark:text-white transition-colors focus:outline-none "
              >
                <ChevronLeftIcon className="w-6 h-6" />
              </button>

              <div className="flex items-center justify-center bg-[#E8ECEF]">
                {data.FrontierList.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => changeSlide(index)}
                    className={`h-1 rounded-full transition-all duration-300 focus:outline-none ${activeIndex2 === index ? 'w-[24px] lg:w-[40px] bg-[#343839]' : 'w-[24px] lg:w-[40px] bg-[#E8ECEF]  hover:bg-[#343839]'}`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => changeSlide(activeIndex2 + 1)}
                className="p-2 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-700 dark:text-white transition-colors focus:outline-none "
              >
                <ChevronRightIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
          <AnimateInView className="flex justify-center items-center" direction="up" delay={0.6}>
            <Link
              href={data?.ButtonFrontier?.url}
              className="flex justify-center items-center px-6 lg:px-8 gap-1 h-[40px] border-[1px] border-black rounded-full text-[14px] font-normal text-[#1F0812] leading-[100%] hover:bg-black hover:text-white transition-all duration-300"
            >
              {data?.ButtonFrontier?.title}
              <svg
                width="28"
                height="16"
                viewBox="0 0 28 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.974853 8.9474L0.974854 6.99777L24.2129 6.99835L18.7152 1.50071L20.0943 0.121645L27.9457 7.97301L20.1002 15.8184L18.7154 14.4336L24.2071 8.94188L0.974853 8.9474Z"
                  fill="currentColor"
                />
              </svg>
            </Link>
          </AnimateInView>
        </div>
      </div>
    </section>
  )
}
function Card({ card, index, activeIndex, totalCards }) {
  let offset = index - activeIndex
  if (offset > totalCards / 2) {
    offset -= totalCards
  } else if (offset < -totalCards / 2) {
    offset += totalCards
  }
  const isVisible = Math.abs(offset) <= 1
  const animate = {
    x: `${offset * 50}%`,
    scale: offset === 0 ? 1 : 0.8,
    zIndex: totalCards - Math.abs(offset),
    opacity: isVisible ? 1 : 0,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 30,
    },
  }
  return (
    <motion.div
      className=" absolute flex-col items-center  justify-center w-[80%] sm:w-[50%]  h-fit gap-3 rounded-[20px] overflow-hidden bg-[#F6F6F6] shadow-md"
      style={{
        transformStyle: 'preserve-3d',
      }}
      animate={animate}
      initial={false}
    >
      <Media
        src={card?.media}
        mute={true}
        mainClassname={`flex justify-center items-center w-full h-[240px] sm:h-[320px] overflow-hidden`}
        videoClassname={'w-full h-full object-cover'}
        imageClassname={'w-full h-full object-cover object-center'}
        heroUiClassname={'w-full h-full object-cover object-center'}
      />
      <div className="flex flex-col justify-center items-center w-full p-4 gap-3">
        <p className="font-montserrat text-[12px] text-black font-normal leading-[120%] text-center">
          {card?.detail}
        </p>
        <div className="flex justify-center items-center w-full">
          <Link
            href={'#'}
            className="flex justify-center items-center text-center w-full h-[40px] bg-button-3  rounded-full text-[12px] font-normal text-white leading-[100%]"
          >
            {card?.title}
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

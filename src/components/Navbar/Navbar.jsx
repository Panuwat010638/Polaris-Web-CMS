'use client'
import LoadingLink from '@/components/ui/LoadingLink'
import { Image } from '@heroui/react'
import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useTransition } from 'react'
import { useState, useEffect, useCallback } from 'react'
import { usePathname, useSelectedLayoutSegments, useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import logoW from '../../../public/assets/Images/Navbar/logoW.png'
import logoS from '../../../public/assets/Images/Navbar/logoS.png'

export default function Navbar({ data, social }) {
  const segment = useSelectedLayoutSegments()

  const router = useRouter()
  const [, startTransition] = useTransition()
  const pathname = usePathname()
  const params = useParams()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false)
  const [scrollPosition, setScrollPosition] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  function onSelectChange(value) {
    startTransition(() => {
      router.replace({ pathname, params }, { locale: value })
    })
  }
  // Throttle function to limit how often the scroll handler runs
  const throttle = (func, delay) => {
    let lastCall = 0
    return function (...args) {
      const now = new Date().getTime()
      if (now - lastCall < delay) {
        return
      }
      lastCall = now
      return func(...args)
    }
  }

  const handleScroll = useCallback(
    throttle(() => {
      const currentPosition = window.scrollY

      setScrollPosition(currentPosition)
      setIsScrolled(currentPosition >= 100)
    }, 100),
    [],
  )

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [handleScroll])

  return (
    <header
      className={` ${isScrolled ? 'bg-[#fcfcfc]/40 backdrop-blur-xl ' : 'lg:bg-transparent'} fixed  w-full top-0 z-[110] transition-all duration-500`}
    >
      <div className="max-w-7xl mx-auto px-6 xl:px-10">
        <div className="flex flex-col w-full h-full">
          {/* Desktop */}

          <div
            className={`hidden lg:flex items-center w-full py-4 justify-between gap-6 relative z-[110]`}
          >
            {/* Logo */}
            <div className="flex items-start justify-start">
              <Link
                href={'/'}
                className={`flex w-[118px] py-[18px] justify-center items-center transition-all duration-500`}
              >
                <Image
                  quality={100}
                  className="object-contain object-center w-full h-[67px]"
                  classNames={{ wrapper: 'object-contain w-full h-[67px]' }}
                  radius="none"
                  src={
                    isScrolled
                      ? data?.logo?.url
                      : `${segment?.length == 0 ? logoW?.src : data?.logo?.url}`
                  }
                  placeholder="blur"
                  alt={data?.logo?.alt ? data?.logo?.alt : 'POLARIS'}
                  title={data?.logo?.alt ? data?.logo?.alt : 'POLARIS'}
                  width="100%"
                  height="100%"
                />
              </Link>
            </div>
            {/* Menu */}
            <div className={`flex bg-transparent items-center justify-between`}>
              <ul className="flex items-center justify-center lg:gap-8 xl:gap-10">
                {data?.navItems?.map((item, index) => (
                  <li
                    className={`group flex justify-center items-center`}
                    key={item?.label + index}
                  >
                    <Link
                      className={`text-[14px] lg:text-[16px] font-medium leading-[125%] font-manrope
                        ${pathname === `${item?.url}` ? 'text-[#B34FFF]' : ` ${isScrolled ? `text-[#000000]` : `${segment?.length == 0 ? 'text-white' : 'text-[#000000]'}`} group-hover:text-[#B34FFF]`} 
                        transition-all duration-500`}
                      href={`` + item?.url}
                    >
                      {item?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* Button */}
            <div className="flex items-center justify-center">
              <Link
                href={data?.Button?.url}
                className="group flex justify-center items-center py-4 px-6 rounded-full bg-black hover:bg-white border-[#545454] border transition-all duration-500"
              >
                <span className="font-manrope text-[18px] font-medium text-white group-hover:text-black leading-[100%] transition-all duration-500">
                  {data?.Button?.title}
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile */}
          <div className="flex lg:hidden justify-between items-center w-full gap-6 h-[60px] relative z-[100]">
            {/* logo */}
            <div className="flex flex-col justify-center items-center h-[39px] w-[69px] relative">
              <Link
                href={`/`}
                className={`flex justify-center items-center w-full h-full z-[101] absolute top-0
                 transition-all duration-300
                  ${mobileMenuOpen == true ? ' opacity-0' : ' opacity-100'}`}
              >
                <Image
                  quality={100}
                  className="object-contain object-center w-full h-[39px]"
                  classNames={{ wrapper: 'object-contain w-full h-[39px]' }}
                  radius="none"
                  src={
                    isScrolled
                      ? data?.logo?.url
                      : `${segment?.length == 0 ? logoW?.src : data?.logo?.url}`
                  }
                  placeholder="blur"
                  alt={data?.logo?.alt ? data?.logo?.alt : 'POLARISlogo'}
                  title={data?.logo?.alt ? data?.logo?.alt : 'POLARISlogo'}
                  width="100%"
                  height="100%"
                />
              </Link>
            </div>
            {/* Button */}
            <button
              id="Button Mobile Menu"
              aria-label="Button Mobile Menu"
              title="Button Mobile Menu"
              type="button"
              className={`flex items-center justify-center p-1 rounded-full`}
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen)
              }}
            >
              <div className="flex flex-col justify-center w-[24px] h-[24px] items-center gap-y-[4px]">
                <svg
                  className={`min-w-[20px] min-h-[2px] rounded transition-all duration-500 ${mobileMenuOpen == true ? 'translate-y-[7px] rotate-45 ' : 'translate-y-0 rotate-0 '}`}
                  width="20"
                  height="2"
                  viewBox="0 0 20 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    className={
                      isScrolled
                        ? 'stroke-black'
                        : `${segment?.length == 0 ? 'stroke-white' : 'stroke-black'}`
                    }
                    d="M0 1H32"
                    strokeWidth="2"
                  />
                </svg>
                <svg
                  className={`min-w-[20px] min-h-[2px] rounded  transition-all duration-500 ${mobileMenuOpen == true ? ' opacity-0 ' : ' opacity-100 '}`}
                  width="20"
                  height="2"
                  viewBox="0 0 20 2"
                  fill="none"
                  xmlns="http://www.w3.org/ 2000/svg"
                >
                  <path
                    className={
                      isScrolled
                        ? 'stroke-black'
                        : `${segment?.length == 0 ? 'stroke-white' : 'stroke-black'}`
                    }
                    d="M0 1H32"
                    strokeWidth="2"
                  />
                </svg>
                <svg
                  className={`min-w-[20px] min-h-[2px] rounded  transition-all duration-500 ${mobileMenuOpen == true ? '-translate-y-[5px] -rotate-45 ' : 'translate-y-0 rotate-0 '}`}
                  width="20"
                  height="2"
                  viewBox="0 0 20 2"
                  fill="none"
                  xmlns="http://www.w3.org/ 2000/svg"
                >
                  <path
                    className={
                      isScrolled
                        ? 'stroke-black'
                        : `${segment?.length == 0 ? 'stroke-white' : 'stroke-black'}`
                    }
                    d="M0 1H32"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </button>
          </div>
          {/* Mobile Navbar Menu */}
          <motion.div
            initial={false}
            animate={mobileMenuOpen ? 'open' : 'closed'}
            className={`flex lg:hidden flex-col justify-between items-center shadow-md w-screen min-h-screen h-full focus:outline-0 fixed left-0 top-0 pr-[20%] bg-black/30 backdrop-blur-xl z-[110] transition-all duration-500 transform 
                  ${mobileMenuOpen == true ? 'translate-x-0' : '-translate-x-full'}`}
          >
            <div className="flex flex-col bg-white relative justify-between items-center w-full min-h-screen h-full sm:w-[592px] gap-12 xs:gap-[100px] px-6 py-6 ">
              {/* Top */}
              <div className="flex flex-col w-full gap-10">
                <div className="flex justify-between items-center w-full">
                  <Link
                    href={`/`}
                    onClick={() => {
                      setMobileMenuOpen(!mobileMenuOpen)
                    }}
                    className="flex justify-center items-center  w-[136px]"
                  >
                    <Image
                      quality={100}
                      className="object-contain object-center w-full h-full"
                      classNames={{ wrapper: 'object-contain w-full h-full' }}
                      radius="none"
                      src={logoS?.src}
                      placeholder="blur"
                      alt={'logo white'}
                      title={'logo white'}
                      width="100%"
                      height="100%"
                    />
                  </Link>
                  <button
                    id="Button Mobile Menu"
                    aria-label="Button Mobile Menu"
                    title="Button Mobile Menu"
                    type="button"
                    className={`flex items-center justify-center p-1 rounded-full`}
                    onClick={() => {
                      setMobileMenuOpen(!mobileMenuOpen)
                    }}
                  >
                    <div className="flex flex-col justify-center w-[24px] h-[24px] items-center gap-y-[4px]">
                      <svg
                        className={`min-w-[20px] min-h-[2px] rounded transition-all duration-500 translate-y-[4px] rotate-45 `}
                        width="20"
                        height="2"
                        viewBox="0 0 20 2"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path className={'stroke-black'} d="M0 1H32" strokeWidth="2" />
                      </svg>

                      <svg
                        className={`min-w-[20px] min-h-[2px] rounded  transition-all duration-500 -translate-y-[2px] -rotate-45`}
                        width="20"
                        height="2"
                        viewBox="0 0 20 2"
                        fill="none"
                        xmlns="http://www.w3.org/ 2000/svg"
                      >
                        <path className={'stroke-black'} d="M0 1H32" strokeWidth="2" />
                      </svg>
                    </div>
                  </button>
                </div>

                <ul className="flex flex-col items-center w-full gap-4 sm:gap-[24px] pb-4">
                  <li
                    key={0}
                    className={`border-b-[1px] border-[#E8ECEF] flex items-center w-full h-[40px] font-montserrat text-[14px] text-[#141718] font-semibold leading-[125%]`}
                  >
                    <Link
                      onClick={() => {
                        setMobileMenuOpen(!mobileMenuOpen)
                      }}
                      href={'/'}
                    >
                      Home
                    </Link>
                  </li>
                  {data?.navItems?.map((item, index) => (
                    <li
                      key={index + 1}
                      className={`${item?.status == true ? 'flex' : 'hidden'} border-b-[1px] border-[#E8ECEF] items-center w-full h-[40px] font-montserrat text-[14px] text-[#141718] font-semibold leading-[125%]`}
                    >
                      <Link
                        onClick={() => {
                          setMobileMenuOpen(!mobileMenuOpen)
                        }}
                        href={`` + item?.url}
                      >
                        {item?.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom */}
              <div className="flex flex-col items-center w-full gap-5">
                <div className="flex items-center justify-center w-full sm:w-auto">
                  <Link
                    href={data?.Button?.url}
                    className="group flex justify-center items-center w-full sm:w-[295px] max-w-[295px] py-2 px-6 rounded-full bg-black hover:bg-white border-[#545454] border transition-all duration-500"
                  >
                    <span className="font-manrope text-[18px] font-medium text-white group-hover:text-black leading-[100%] transition-all duration-500">
                      {data?.Button?.title}
                    </span>
                  </Link>
                </div>
                <div className="flex items-center justify-start gap-8">
                  {/* Facebook */}
                  <a
                    className={`${social?.facebookCheckbox ? 'flex' : 'hidden'} justify-center items-center w-[24px] h-[24px]`}
                    href={social?.facebook}
                    target="_blank"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M18.5 3H15.5C12.7386 3 10.5 5.23858 10.5 8V10H6.5V14H10.5V21H14.5V14H18.5V10H14.5V8C14.5 7.44772 14.9477 7 15.5 7H18.5V3Z"
                        stroke="#141718"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  {/* IG */}
                  <a
                    className={`${social?.instagramCheckbox ? 'flex' : 'hidden'} justify-center items-center w-[24px] h-[24px]`}
                    href={social?.instagram} 
                    target="_blank"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="2.5"
                        y="2"
                        width="20"
                        height="20"
                        rx="4"
                        stroke="#141718"
                        strokeWidth="1.5"
                      />
                      <circle cx="18.5" cy="6" r="1" fill="#141718" />
                      <circle cx="12.5" cy="12" r="5" stroke="#141718" strokeWidth="1.5" />
                    </svg>
                  </a>
                  {/* Line */}
                  <a
                    className={`${social?.lineCheckbox ? 'flex' : 'hidden'} justify-center items-center w-[24px] h-[24px]`}
                    href={social?.line}
                    target="_blank"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="2.5"
                        y="3"
                        width="20"
                        height="18"
                        rx="4"
                        stroke="#141718"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M10.9472 8.72361L15.7111 11.1056C16.4482 11.4741 16.4482 12.5259 15.7111 12.8944L10.9472 15.2764C10.2823 15.6088 9.5 15.1253 9.5 14.382V9.61803C9.5 8.87465 10.2823 8.39116 10.9472 8.72361Z"
                        stroke="#141718"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  )
}

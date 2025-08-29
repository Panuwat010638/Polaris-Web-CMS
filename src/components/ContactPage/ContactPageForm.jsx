'use client'
import { Image } from '@heroui/image'
import { useState } from 'react'
import { AnimateInView, StaggerContainer, StaggerItem } from '../animations'

export default function ContactPageForm({ data }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    companyName: '',
    lineId: '',
    service: '',
  })
  const [success, setSuccess] = useState(false)
  const [activeModal, setActiveModal] = useState(false)
  const [showAlert, setShowAlert] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const handleInputChange = (e) => {
    const value = e.target.value
    const name = e.target.name
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }
  
  const isFormValid = () => {
    return (
      formData.name.trim() !== '' &&
      formData.email.trim() !== '' &&
      formData.phoneNumber.trim() !== '' &&
      formData.service.trim() !== '' 
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isFormValid()) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form')
      }

      const result = await response.json()
      if (!result.success) {
        throw new Error(result.error || 'Failed to submit form')
      }

      setFormData({
        name: '',
        email: '',
        phoneNumber: '',
        companyName: '',
        lineId: '',
        service: '',
      })

      setSuccess(true)
      alert('ส่งข้อความเรียบร้อย')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      console.error('Error submitting form:', error)
      setError(error.message)
      setTimeout(() => {
        setShowAlert(false)
      }, 3000)
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-6 xl:px-12 pb-[64px] sm:pb-[84px] lg:pb-[120px]">
        <div className="flex flex-col justify-center items-center w-full h-full gap-9 lg:gap-12">
          {/* Image - Mobile */}
          <AnimateInView 
            className="flex lg:hidden justify-center items-center w-full sm:w-[535px]"
            direction="fade"
            delay={0.2}
            duration={0.8}
          >
            <Image
              quality={100}
              className="object-contain object-center w-full"
              classNames={{ wrapper: 'object-contain w-full' }}
              radius="none"
              src={data?.imageForm?.url}
              placeholder="blur"
              alt={data?.imageForm?.alt ? data?.imageForm?.alt : 'POLARISlogo'}
              title={data?.imageForm?.alt ? data?.imageForm?.alt : 'POLARISlogo'}
              width="100%"
              height="100%"
            />
          </AnimateInView>
          
          {/* Top */}
          <div className="grid grid-cols-1 lg:grid-cols-2 w-full sm:w-[592px] lg:w-full gap-9 lg:gap-[44px]">
            {/* L */}
            <AnimateInView 
              className="flex flex-col lg:flex-row justify-center lg:justify-between items-center xl:items-end w-full gap-9 lg:gap-[44px]"
              direction="left"
              delay={0.1}
              duration={0.8}
            >
              <div className="flex w-full lg:w-[calc(100%-85px)] ">
                <h2
                  className="font-montserrat text-[32px] sm:text-[42px] xl:text-[50px] text-transparent italic font-bold tracking-wider leading-[100%] uppercase whitespace-pre-line 
                    inline bg-clip-text bg-gradient-to-r from-[rgba(0,215,254,0.8)]  via-[rgb(179,79,255)] to-[rgb(0,255,211)]"
                >
                  {data?.headerForm}
                </h2>
              </div>
              <svg
                className=" rotate-90 lg:rotate-0"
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
            
            {/* R */}
            <AnimateInView 
              className="flex w-full"
              direction="right"
              delay={0.3}
              duration={0.8}
            >
              <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-black font-normal leading-[180%] lg:whitespace-pre-line">
                {data?.detailForm}
              </p>
            </AnimateInView>
          </div>
          
          {/* Bottom */}
          <div className="grid grid-cols-1 lg:grid-cols-2 w-full sm:w-[592px] lg:w-full gap-9 lg:gap-[44px]">
            {/* Image - Desktop */}
            <AnimateInView 
              className="hidden lg:flex justify-center items-center w-full"
              direction="left"
              delay={0.4}
              duration={0.8}
            >
              <Image
                quality={100}
                className="object-contain object-center w-full"
                classNames={{ wrapper: 'object-contain w-full' }}
                radius="none"
                src={data?.imageForm?.url}
                placeholder="blur"
                alt={data?.imageForm?.alt ? data?.imageForm?.alt : 'POLARISlogo'}
                title={data?.imageForm?.alt ? data?.imageForm?.alt : 'POLARISlogo'}
                width="100%"
                height="100%"
              />
            </AnimateInView>
            
            <AnimateInView 
              direction="right"
              delay={0.5}
              duration={0.8}
            >
              <form
                onSubmit={handleSubmit}
                className="flex flex-col items-center w-full gap-9 lg:gap-[44px] lg:pl-[40px]"
              >
                {/* Input */}
                <StaggerContainer 
                  className="flex flex-col w-full gap-4 font-montserrat font-medium"
                  delayChildren={0.2}
                  staggerDelay={0.1}
                >
                  {/* ชื่อนามสกุล */}
                  <StaggerItem 
                    className="flex flex-col gap-2"
                    direction="up"
                    distance={20}
                  >
                    <label
                      htmlFor="name"
                      className="text-[16px] text-[#6C7275] font-bold leading-[125%]"
                    >
                      {'FULL NAME'} <span className="text-[rgb(179,79,255)]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={'Name'}
                      className="h-[40px] lg:h-[48px] px-4 rounded-[10px] border-[1px] border-[#7D7D7D] focus:outline-none focus:border-[rgb(179,79,255)] bg-white text-[#121212] placeholder:text-[#737373]"
                    />
                  </StaggerItem>
                  
                  {/* อีเมล */}
                  <StaggerItem 
                    className="flex flex-col gap-2"
                    direction="up"
                    distance={20}
                  >
                    <label
                      htmlFor="email"
                      className="text-[16px] text-[#6C7275] font-bold leading-[125%]"
                    >
                      {'EMAIL ADDRESS'} <span className="text-[rgb(179,79,255)]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder={'Email'}
                      className="h-[40px] lg:h-[48px] px-4 rounded-[10px] border-[1px] border-[#7D7D7D] focus:outline-none focus:border-[rgb(179,79,255)] bg-white text-[#121212] placeholder:text-[#737373]"
                    />
                  </StaggerItem>
                  
                  {/* เบอร์โทรศัพท์ */}
                  <StaggerItem 
                    className="flex flex-col gap-2"
                    direction="up"
                    distance={20}
                  >
                    <label
                      htmlFor="phoneNumber"
                      className="text-[16px] text-[#6C7275] font-bold leading-[125%]"
                    >
                      {'TEL.'} <span className="text-[rgb(179,79,255)]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      id="phoneNumber"
                      required
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      placeholder={'Tel.'}
                      className="h-[40px] lg:h-[48px] px-4 rounded-[10px] border-[1px] border-[#7D7D7D] focus:outline-none focus:border-[rgb(179,79,255)] bg-white text-[#121212] placeholder:text-[#737373]"
                    />
                  </StaggerItem>

                  {/* ชื่อบริษัท */}
                  <StaggerItem 
                    className="flex flex-col gap-2"
                    direction="up"
                    distance={20}
                  >
                    <label
                      htmlFor="companyName"
                      className="text-[16px] text-[#6C7275] font-bold leading-[125%]"
                    >
                      {'COMPANY NAME'}
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      id="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder={'Company Name'}
                      className="h-[40px] lg:h-[48px] px-4 rounded-[10px] border-[1px] border-[#7D7D7D] focus:outline-none focus:border-[rgb(179,79,255)] bg-white text-[#121212] placeholder:text-[#737373]"
                    />
                  </StaggerItem>

                  {/* Line ID */}
                  <StaggerItem 
                    className="flex flex-col gap-2"
                    direction="up"
                    distance={20}
                  >
                    <label
                      htmlFor="lineId"
                      className="text-[16px] text-[#6C7275] font-bold leading-[125%]"
                    >
                      {'LINE ID'}
                    </label>
                    <input
                      type="text"
                      name="lineId"
                      id="lineId"
                      value={formData.lineId}
                      onChange={handleInputChange}
                      placeholder={'Line ID'}
                      className="h-[40px] lg:h-[48px] px-4 rounded-[10px] border-[1px] border-[#7D7D7D] focus:outline-none focus:border-[rgb(179,79,255)] bg-white text-[#121212] placeholder:text-[#737373]"
                    />
                  </StaggerItem>

                  {/* เรื่องที่ต้องการติดต่อ */}
                  <StaggerItem 
                    className="flex flex-col gap-2"
                    direction="up"
                    distance={20}
                  >
                    <label
                      htmlFor="Services"
                      className="text-[16px] text-[#6C7275] font-bold leading-[125%]"
                    >
                      {'SERVICES'} <span className="text-[rgb(179,79,255)]">*</span>
                    </label>
                    <select
                      name="service"
                      id="service"
                      required
                      value={formData.service}
                      onChange={handleInputChange}
                      className="h-[40px] lg:h-[48px] px-4 rounded-[10px] border-[1px] border-[#7D7D7D] focus:outline-none focus:border-[rgb(179,79,255)] bg-white text-[#737373] appearance-none cursor-pointer"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                        backgroundPosition: 'right 12px center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '16px',
                      }}
                    >
                      <option value="" disabled>
                        {'Select a Services'}
                      </option>
                      <option value="E-commerce Acceleration">{'E-commerce Acceleration'}</option>
                      <option value="Architectural Design Concept">{'Architectural Design Concept'}</option>
                      <option value="Animation">{'Animation'}</option>
                      <option value="Virtual Try-on">{'Virtual Try-on'}</option>
                      <option value="Images & Video Generation">{'Images & Video Generation'}</option>
                      <option value="AI Stage Visuals">{'AI Stage Visuals'}</option>
                      <option value="AI Mascots & Characters">{'AI Mascots & Characters'}</option>
                    </select>
                  </StaggerItem>
                </StaggerContainer>
                
                <AnimateInView 
                  className="flex items-center justify-center w-full lg:w-auto"
                  direction="up"
                  delay={1.2}
                  duration={0.6}
                >
                  <button
                    disabled={!isFormValid() || isLoading}
                    type="submit"
                    className={`group flex justify-center items-center w-full sm:w-[295px] max-w-[295px] py-2 px-6 h-[40px] lg:h-[48px] rounded-full
                      font-manrope text-[18px] font-medium leading-[100%] transition-all duration-500
                    ${
                      isFormValid() && !isLoading
                        ? 'bg-black hover:bg-white border-[#545454] border text-white hover:text-black group-hover:text'
                        : 'bg-gray-400 cursor-not-allowed text-gray-600'
                    }`}
                  >
                    {isLoading ? 'SUBMITING...' : 'SUBMIT INQUIRY'}
                  </button>
                </AnimateInView>
              </form>
            </AnimateInView>
          </div>
        </div>
      </div>
    </section>
  )
}

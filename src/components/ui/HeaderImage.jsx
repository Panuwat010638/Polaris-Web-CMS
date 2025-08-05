'use client'

export default function HeaderImage({text,image}) {
  return (
    <section className='bg-[#ECEEED]'>
        <div className='max-w-[1400px] mx-auto sm:px-[20px] pt-0 sm:pt-6 pb-6'>
            <div className='flex flex-col justify-center items-center w-full'>
                {/* Banner */}
                <div 
                    className="flex justify-center items-center w-full h-[110px] sm:h-[224px] sm:rounded-[24px] lg:rounded-[40px] bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${image})`
                    }}
                >
                    <h1 className="text-[24px] sm:text-[36px] lg:text-[50px] text-[#F2F2F2] font-bold leading-[125%]">
                        {text}
                    </h1>
                </div>
            </div>
        </div>
    </section>
  )
}

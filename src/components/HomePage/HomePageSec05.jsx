'use client'
import { useLocale } from 'next-intl'
import Link from 'next/link'
import { ProductCard } from '../product/ProductCard'

export default function HomePageSec05({ data, products }) {
  const locale = useLocale()
  return (
    <section className="bg-[#ECEEED]">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 2xl:px-0 pb-[48px] lg:pb-[80px]">
        <div className="flex flex-col justify-center items-center w-full h-full gap-8 lg:gap-10">
          {/* Header */}
          <div className='flex flex-col lg:flex-row lg:justify-between justify-center items-center w-full sm:w-[592px] lg:w-full gap-6'>
            {/* L */}
            <div className='flex flex-col gap-4'>
                <h2 className='text-[#488B71] text-[36px] md:text-[48px] font-bold leading-[125%]'>
                    {data?.HeaderProduct?.header}
                </h2>
                <h3 className='text-[#052619] text-[20px] sm:text-[24px] lg:text-[32px] font-normal leading-[125%]'>
 {data?.HeaderProduct?.subheader}
                </h3>
            </div>
            {/* R */}
            <div className='hidden lg:flex justify-end items-center lg:w-[450px]'>
                <p className='text-[ 14px] lg:text-[16px] text-[#000000] font-normal leading-[150%]'>
{data?.HeaderProduct?.detail}
                </p>
            </div>
          </div>
          {/* Products */}
          <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6 w-full sm:w-[592px] lg:w-full">
            {products?.slice(0, 20)?.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
          {/* Button */}
          <div className="flex justify-center items-center">
            <Link
              href={`/${locale}${data?.ButtonProduct?.url}`}
              className="bg-[#EFDE81] w-full lg:w-auto text-[20px] text-[#4A431B] font-bold px-8 py-3 rounded-full transition-colors"
            >
              {data?.ButtonProduct?.title}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

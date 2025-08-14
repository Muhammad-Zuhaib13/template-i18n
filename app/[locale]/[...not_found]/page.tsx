import React from 'react'
import Image from 'next/image'
const page: React.FC<any> = ({ params: { locale } }) => {
  return (
    <div className='h-[70dvh] w-full flex justify-center items-center'>
      <div className='relative w-full h-full bg-404'>
        <div className='relative w-full h-full'>
          {/* <Image src="/assets/images/404/404-lg.png" fill alt="404" className='object-cover object-top lg:block hidden' />
          <Image src="/assets/images/404/404-md.png" fill alt="404" className='object-cover object-top md:block hidden' />
          <Image src="/assets/images/404/404-xs.png" fill alt="404" className='object-cover object-top md:hidden block' />
          */}
          <div className='absolute top-[20%] left-0 right-0 mx-auto z-20 text-black flex flex-col lg:gap-[50px] md:gap-[40px] gap-[30px] justify-center text-center '>
            <h1 className='font-404 font-nohemiSemiBold rtl:font-DinTextMedium '>404</h1>
            <div className='flex flex-col lg:gap-[30px] md:gap-[24px] [20px] px-[20px]'>
              <h3 className='heading-quaternary font-nohemiRegular rtl:font-DinTextMedium'>{locale === "ar" ? "في شيء ناقص" : "Something’s Missing"}</h3>
              <p className='finance-card-bl-heading font-nohemiRegular rtl:font-DinTextLight'> {locale === "ar"
                ? "!عذرًا، شكله دخلنا الطريق الغلط"
                : "Oops, looks like we took a wrong turn!"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page

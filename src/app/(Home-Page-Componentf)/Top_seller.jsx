import React from 'react'

import seller1 from '../../../public/image/seller1.jpg'
import seller2 from '../../../public/image/seller2.jpg'
import seller3 from '../../../public/image/seller3.jpg'
import seller4 from '../../../public/image/seller4.jpg'
import seller5 from '../../../public/image/seller5.jpg'

import Image from 'next/image'

export default function Top_seller() {
  return (
    <div className=' max-w-[1440px] md:px-[232px] mx-auto'>
      {/* Top Sellers */}
      <section className="px-8 mt-6">
        <h3 className="text-xl font-semibold mb-4">Top Sellers</h3>
        <div className=" grid md:grid-cols-5 gap-3  pb-4">
          <div
            className="bg-gray-900 p-4 rounded-xl  text-center shadow-lg">
            <Image src={seller1} alt='seller1' className=' h-16 w-16 rounded-full mx-auto object-cover' />
            <h4 className="font-semibold text-sm">Mia Ayna</h4>
            <p className="text-gray-400 text-xs">4.250Eth</p>
          </div>
          <div
            className="bg-gray-900 p-4 rounded-xl text-center shadow-lg">
            <Image src={seller2} alt='seller1' className=' h-16 w-16 rounded-full mx-auto object-cover' />
            <h4 className="font-semibold text-sm">Rian Leon</h4>
            <p className="text-gray-400 text-xs">4.932Eth</p>
          </div>
          <div
            className="bg-gray-900 p-4 rounded-xl text-center shadow-lg">
            <Image src={seller3} alt='seller1' className=' h-16 w-16 rounded-full mx-auto object-cover' />
            <h4 className="font-semibold text-sm">leady Young</h4>
            <p className="text-gray-400 text-xs">4.620Eth</p>
          </div>
          <div
            className="bg-gray-900 p-4 rounded-xl  text-center shadow-lg">
            <Image src={seller4} alt='seller1' className=' h-16 w-16 rounded-full mx-auto object-cover' />
            <h4 className="font-semibold text-sm">Black Glass</h4>
            <p className="text-gray-400 text-xs">4.15Eth</p>
          </div>
          <div
            className="bg-gray-900 p-4 rounded-xl  text-center shadow-lg">
            <Image src={seller5} alt='seller1' className=' h-16 w-16 rounded-full mx-auto object-cover' />
            <h4 className="font-semibold text-sm">Bhudiman</h4>
            <p className="text-gray-400 text-xs">3.921Eth</p>
          </div>
         
        </div>
      </section>

    </div>
  )
}

'use client'
import React, { useEffect, useState } from 'react'

import Image from 'next/image'
import Link from 'next/link'
export default function Hot_Bids() {

  const [nfts, setNft] = useState([])

  useEffect(() => {

    fetch('/json_file/nft.json')
      .then(res => res.json())
      .then(data => {

        setNft(data)

      })

  }, []);

  // console.log('this is my all nft data', nfts)


  return (
    <div className=' max-w-[1440px] md:px-[232px] mx-auto '>
      {/* Hot Bids */}
      <section className="px-8 mt-6">
        <h3 className="text-xl font-semibold mb-4">Hot Bids</h3>
        <div className=" grid md:grid-cols-4 gap-3  pb-4">
          {
            nfts.map((data, index) => (
              <div key={index}
                className="bg-gray-900 p-4 rounded-xl  text-center shadow-lg">
                <img src={data?.image} alt='bids1' className=' h-30 w-35  mx-auto  object-cover' />
                <Link href={`/${data.id}`}>
                  <h4 className="font-semibold text-sm">{data?.nft_name}</h4>

                </Link>
                <p className="text-gray-400 text-xs">{data?.price}</p>
              </div>
            ))
          }

        </div>
        <div className=' flex items-center justify-center py-6'>
          <button className="px-10 py-2  bg-pink-600 rounded-lg font-medium">Load More</button>
        </div>
      </section>
    </div>
  )
}

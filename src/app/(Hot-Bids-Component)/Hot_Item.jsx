"use client"
import React, { useEffect, useState } from 'react'
import bids from '../../../public/image/bids1.jpg'
import seller from '../../../public/image/seller1.jpg'
import Image from 'next/image'

export default function Hot_Item({ params }) {

  const { id } = params;

  const [nfts, setNft] = useState([])
  const [singledata, setSingleData] = useState(null)

  useEffect(() => {

    fetch('/json_file/nft.json')
      .then(res => res.json())
      .then(data => {
        setNft(data)
        const newData = data.find(item => item.id == id);
        setSingleData(newData)


      })

  }, [id]);

  console.log('dynamic route this is my all nft data', nfts)
  console.log("route param id =", id);

  return (
    <div>
      <div className="min-h-screen bg-[#1c1c24] text-white p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

        <div className="flex justify-center items-center">
          <Image
            src={bids}
            alt="img"
            className="rounded-2xl w-full max-w-xl object-cover"
          />
        </div>
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Abstact Smoke Red Blue</h1>
            <p className="text-gray-400 mt-1">From 4.5 ETH · 20 of 25 available</p>
          </div>
          <div className="flex items-center gap-3">
            <Image
              src={seller}
              alt="seller"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="text-sm text-gray-400">Creator</p>
              <p className="font-medium">Mia Ayana</p>
            </div>
          </div>


          <div className="border-b border-gray-700 flex gap-8 pb-2 text-gray-400">
            <button className="text-white border-b-2 border-pink-500 pb-2">Details</button>
            <button>Offers</button>
            <button>History</button>
          </div>
          <p className="text-gray-300 leading-7">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, atque fugit perspiciatis impedit commodi corporis vitae dolor et assumenda magni facilis eius consectetur obcaecati alias, ipsam, natus ullam sunt distinctio?
          </p>

          <div className="flex gap-4 mt-4">
            <button className="bg-pink-600 text-white px-6 py-4 rounded-xl text-lg">
              Buy for 4.5 ETH
            </button>
            <button className="border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-6 py-4 rounded-xl text-lg">
              Make Offer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

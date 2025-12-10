'use client'
import React, { useEffect, useState } from 'react'

export default function Page({ params }) {
  const { id } = params
  const [singledata, setSingleData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return

    fetch('/json_file/nft.json')
      .then(res => res.json())
      .then(data => {
        // JSON ids are strings, compare as strings
        const found = data.find(item => item.id === id)
        setSingleData(found)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching NFT JSON:', err)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return <div className="text-white p-20 text-center">Loading NFT Details...</div>
  }

  if (!singledata) {
    return <div className="text-white p-20 text-center">NFT not found!</div>
  }

  return (
    <div className="min-h-screen bg-[#1c1c24] text-white p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* NFT Image */}
      <div className="flex justify-center items-center">
        <img
          src={singledata.image}
          alt={singledata.nft_name}
          className="rounded-2xl w-full max-w-xl object-cover"
        />
      </div>

      {/* NFT Details */}
      <div className="flex flex-col justify-center space-y-6">
        <h1 className="text-3xl font-bold">{singledata.nft_name}</h1>
        <p className="text-gray-400 mt-1">
          From {singledata.price} ETH · {singledata.available_quantity} available
        </p>
        <p className="text-gray-300">{singledata.description}</p>
        <p className="text-sm text-gray-400">Creator: {singledata.creator_name}</p>

        <div className="flex gap-4 mt-4">
          <button className="bg-pink-600 text-white px-6 py-4 rounded-xl text-lg">
            Buy for {singledata.price} ETH
          </button>
          <button className="border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-6 py-4 rounded-xl text-lg">
            Make Offer
          </button>
        </div>
      </div>
    </div>
  )
}

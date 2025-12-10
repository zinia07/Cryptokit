import Link from 'next/link'
import React from 'react'

export default function Navbar() {
  return (
    <div className=' max-w-[1440px] mx-auto'>
      <div className=" bg-black shadow-sm">
      <header className=" grid items-center justify-between px-8 py-4 border-b border-gray-800 grid-cols-12">
       <Link href={'/'}>
        <div className="col-span-2 items-center gap-3 flex">
          <div className="w-8 h-8 bg-pink-500 rounded-md"></div>
          <h1 className="text-xl font-bold">Cryptoket</h1>
        </div>
       </Link>

        <div className="col-span-5 px-10">
          <input
            type="text"
            placeholder="Search item here..."
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-gray-300 focus:outline-none"
          />
        </div>

        <div className="col-span-5 items-center gap-6 text-gray-300 flex justify-between">
          <div>
            <ul className=' flex gap-x-3'>
            <li>Explore</li>
            <li> My item</li>
            <li>Following</li>
          </ul>
          </div>

          <div className='space-x-3'>
            <button className="px-4 py-2 bg-pink-600 rounded-lg font-medium">Create</button>
            <button className="px-4 py-2 bg-pink-600 rounded-lg font-medium">Connect</button>
          </div>
        </div>
      </header>


    </div>
    </div>
  )
}

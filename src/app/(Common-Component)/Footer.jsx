   import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between">

        <div className="mb-8 md:mb-0">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mr-2">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-lg">CryptoKet</span>
          </div>
          <p className="mb-4">Get the latest Updates</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your Email"
              className="px-4 py-2 rounded-l bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
            />
            <button className="bg-pink-500 px-4 py-2 rounded-r text-white font-semibold hover:bg-pink-600">
              Email Me!
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-50">
       

          <div>
            <h3 className="font-bold mb-4">CryptoKet</h3>
            <ul className="space-y-2">
              <li className="hover:text-pink-500 cursor-pointer">Explore</li>
              <li className="hover:text-pink-500 cursor-pointer">How it Works</li>
              <li className="hover:text-pink-500 cursor-pointer">Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <ul className="space-y-2">
              <li className="hover:text-pink-500 cursor-pointer">Help Center</li>
              <li className="hover:text-pink-500 cursor-pointer">Terms of service</li>
              <li className="hover:text-pink-500 cursor-pointer">Legal</li>
              <li className="hover:text-pink-500 cursor-pointer">Privacy policy</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
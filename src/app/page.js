import Image from "next/image";
import Navbar from "./(Common-Component)/Navbar";
import Hero from "./(Home-Page-Componentf)/Hero";
import Top_seller from "./(Home-Page-Componentf)/Top_seller";
import Footer from "./(Common-Component)/Footer";
import Hot_Bids from "./(Home-Page-Componentf)/Hot_Bids";

export default function Home() {
  return (
  <div>
    <Hero/>
    <Top_seller/>
    <Hot_Bids/>
    <Footer/>
  </div>
  );
}

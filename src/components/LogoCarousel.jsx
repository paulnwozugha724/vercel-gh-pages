import React from 'react'
import Logo1 from "../assets/logos/f293ef2c8633e7f95d4075d420df34bf.jpg";
import Logo2 from "../assets/logos/Free download Bitso logo.jpg";
import Logo3 from "../assets/logos/Set of internet virtual cryptocurrency vector….jpg";
import Logo4 from "../assets/logos/bit by Noe Araujo.jpg";
import Logo5 from "../assets/logos/….jpg";
import Logo6 from "../assets/logos/bitcoin-icon.png";

const LogoCarousel = () => {
  return (
    <div className='pt-18 overflow-hidden'>
        <div className='flex space-x-12 justify-between items-center animate-marquee'>
            <img src={Logo1} alt="" className='h-26'/>
            <img src={Logo2} alt="" className='h-26'/>
            <img src={Logo3} alt="" className='h-16'/>
            <img src={Logo4} alt="" className='h-29'/>
            <img src={Logo5} alt="" className='h-16'/>
            <img src={Logo6} alt="" className='h-10'/>
        </div>
    </div>
  )
}

export default LogoCarousel

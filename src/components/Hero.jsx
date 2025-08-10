import React from 'react'
import bannerImg from "../assets/chain-process-img.png"
import LogoCarousel from './LogoCarousel'

const Home = () => {
  return (
    <section className="bg-white pt-12" id="about">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* left side */}
          <div className="md:w-1/2">
            <div>
              <h1 className="text-3xl font-bold text-[#191a23] mb-4">
                Navigating the digital landscape for success
              </h1>
              <p className="text-gray-600 mb-6">
                Our digital marketing agency helps businesses grow and succeed
                online through a range of service including SEO, PPC, social
                media marketing, and content creation.
              </p>
              <button className="inline-block px-6 py-3 bg-black text-white font-semibold rounded-md hover:bg-purple-600 transition-all duration-300">
                Book a consultation
              </button>
            </div>
          </div>

          {/* right side */}
          <div className="md:w-1/2">
            <img src={bannerImg} alt="" className="w-full h-auto rounded-md" />
          </div>
        </div>

        {/* {brand logo} */}
        <LogoCarousel />
      </div>
    </section>
  );
}

export default Home

import Image from 'next/image'
import React from 'react'

const Hero = () => {
  return (
    <div className='grid grid-cols-1
    md:grid-cols-2'>
      <div className="p-6 bg-white max-w-sm mx-auto">
  <h2 className="text-2xl font-bold text-gray-900 mb-2">Premium Car Rental in</h2>
  <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Area</h2>
  <p className="text-gray-500 mb-6">
    Book the selected car effortlessly, Pay for driving only, Book the Car Now
  </p>
  <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full shadow-md">
    Explore Cars
  </button>
      </div>
      <div>
       

<Image
  src="/hero.png"
  alt="Hero"
  width={1200}
  height={500}
  priority   
  className="w-full h-auto"
/>

      </div>
    </div>
  )
}

export default Hero

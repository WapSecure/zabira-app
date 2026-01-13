'use client'

import { useState, useEffect } from 'react'

const SLIDES = [
  {
    id: 1,
    title: 'SELL & GAIN up to ₦50 on every $ Crypto Trade',
    bgColor: 'bg-gradient-to-r from-blue-500 to-purple-500',
  },
  {
    id: 2,
    title: 'Speed UP Your Crypto, Giftcard & Bill Payments',
    bgColor: 'bg-gradient-to-r from-green-500 to-teal-500',
  },
]

export default function Slider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="mt-8">
      <div className="relative h-48 md:h-64 rounded-lg overflow-hidden">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 flex items-center justify-center p-8 transition-opacity duration-500
              ${slide.bgColor} ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <h2 className="text-white text-2xl md:text-3xl font-bold text-center">
              {slide.title}
            </h2>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-8 h-1 rounded-full transition-all ${
              index === currentSlide ? 'bg-primary' : 'bg-neutral-200'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
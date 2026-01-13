'use client'

import { useState } from 'react'
import { SLIDES } from '@/lib/constants'

export default function Sidebar() {
  const [activeSlide, setActiveSlide] = useState(0)

  return (
    <aside className="hidden lg:flex lg:w-1/4 xl:w-1/3 flex-col h-screen sticky top-0">
      <div 
        className="flex-1 p-8 rounded-r-xl"
        style={{
          backgroundImage: 'url(/bgImage.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="flex items-center gap-2 mb-16">
          <div className="w-8 h-8 bg-primary rounded-lg"></div>
          <span className="text-xl font-bold text-white">Zabira</span>
        </div>

        <div className="flex flex-col items-center justify-center space-y-12 mt-32">
          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => setActiveSlide(index)}
            >
              <div className={`w-12 h-12 rounded-lg mb-3 flex items-center justify-center
                ${activeSlide === index ? 'bg-white/20' : 'bg-white/10'} 
                transition-all group-hover:bg-white/20`}>
                <div className="text-white text-lg">{index + 1}</div>
              </div>
              
              {activeSlide === index && (
                <div className="text-center max-w-xs">
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {slide.title}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {slide.subtitle}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center space-x-1 mt-12">
          {SLIDES.map((_, index) => (
            <div
              key={index}
              className={`h-1 w-8 rounded-full transition-all ${
                activeSlide === index ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </aside>
  )
}


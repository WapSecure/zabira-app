"use client";

import { useState, useEffect } from "react";
import { LogoIcon } from "../ui/icons";
import { TradeGiftIcon, CustomerSupportIcon, PayBillsIcon } from "../ui/icons";

const SLIDES = [
  {
    id: 1,
    title: "Trade Giftcards",
    desc: "Trade giftcards with Bitcoin, Ether, Tether, and more.",
    icon: TradeGiftIcon,
  },
  {
    id: 2,
    title: "Customer Support",
    desc: "We provide excellent customer support to ensure seamless experience",
    icon: CustomerSupportIcon,
  },
  {
    id: 3,
    title: "Pay Bills",
    desc: "Instantly pay all your bills and make payments all over the world",
    icon: PayBillsIcon,
  },
];

export default function SidebarSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const ActiveIcon = SLIDES[activeSlide].icon;

  return (
    <div className="hidden lg:flex lg:w-1/4 xl:w-1/3 flex-col h-screen sticky top-0">
      <div
        className="flex-1 p-8 rounded-r-xl relative"
        style={{
          background:
            "linear-gradient(135deg, #5B129F 0%, #9234EA 50%, #521D84 100%)",
        }}
      >
        <div className="flex items-center gap-2">
          <LogoIcon />
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
          <div className="mb-8">
            <ActiveIcon className="w-24 h-24 text-white" />
          </div>

          <div className="text-center max-w-xs mb-12">
            <h3 className="text-white font-semibold text-xl mb-3">
              {SLIDES[activeSlide].title}
            </h3>
            <p className="text-white/70 text-sm">{SLIDES[activeSlide].desc}</p>
          </div>

          <div className="flex justify-center space-x-2 mt-auto mb-8">
            {SLIDES.map((_, index) => (
              <div
                key={index}
                className={`h-1 w-8 rounded-full transition-all duration-300 ${
                  activeSlide === index ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-white text-sm font-medium">
            Speed UP Your Crypto, Gift Card & Bill Payments
          </p>
        </div>
      </div>
    </div>
  );
}

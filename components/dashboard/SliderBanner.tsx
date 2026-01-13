"use client";

import { useState, useEffect } from "react";
import { CoinListIcon } from "@/components/ui/icons";

const SLIDES = [
  {
    id: 1,
    cards: [
      {
        id: 1,
        title: "SELL & GAIN up to ₦50 on every $ Crypto Trade",
        gradient:
          "linear-gradient(135deg, #3F9906 0%, #C3BC02 50%, #4B9C06 100%)",
        icon: CoinListIcon,
      },
      {
        id: 2,
        title: "Speed UP Your Crypto, Giftcard & Bill Payments",
        gradient:
          "linear-gradient(135deg, #5B129F 0%, #9234EA 50%, #521D84 100%)",
        icon: null,
      },
    ],
  },
  {
    id: 2,
    cards: [
      {
        id: 3,
        title: "Zero Transaction Fees This Month!",
        gradient:
          "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 50%, #FF6B6B 100%)",
        icon: null,
      },
      {
        id: 4,
        title: "Get 10% Bonus on Your First Deposit",
        gradient:
          "linear-gradient(135deg, #4ECDC4 0%, #44A08D 50%, #093637 100%)",
        icon: null,
      },
    ],
  },
  {
    id: 3,
    cards: [
      {
        id: 5,
        title: "Trade with Confidence - 24/7 Support",
        gradient:
          "linear-gradient(135deg, #8E2DE2 0%, #4A00E0 50%, #8E2DE2 100%)",
        icon: null,
      },
      {
        id: 6,
        title: "Instant Withdrawals - No Waiting",
        gradient:
          "linear-gradient(135deg, #F46B45 0%, #EEA849 50%, #F46B45 100%)",
        icon: null,
      },
    ],
  },
  {
    id: 4,
    cards: [
      {
        id: 7,
        title: "Earn Rewards on Every Trade",
        gradient:
          "linear-gradient(135deg, #11998E 0%, #38EF7D 50%, #11998E 100%)",
        icon: null,
      },
      {
        id: 8,
        title: "Secure & Fast Transactions",
        gradient:
          "linear-gradient(135deg, #FC5C7D 0%, #6A82FB 50%, #FC5C7D 100%)",
        icon: null,
      },
    ],
  },
];

export default function SliderBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-6 md:mt-8">
      <div className="relative">
        <div className="flex flex-col lg:flex-row gap-3">
          {SLIDES[currentSlide].cards.map((card) => (
            <div
              key={card.id}
              className="w-full lg:w-[599.5px] h-[100px] md:h-[116px] rounded-xl p-6 md:p-8 lg:p-12 flex items-center justify-start"
              style={{ background: card.gradient }}
            >
              {card.icon && (
                <div className="mr-4 hidden md:block">
                  <card.icon className="w-8 h-8 md:w-12 md:h-12" />
                </div>
              )}
              <h3 className="text-white text-base md:text-lg lg:text-2xl font-semibold">
                {card.title}
              </h3>
            </div>
          ))}
        </div>

        <button
          onClick={() =>
            setCurrentSlide(
              (prev) => (prev - 1 + SLIDES.length) % SLIDES.length
            )
          }
          className="hidden lg:block absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
        >
          ←
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % SLIDES.length)}
          className="hidden lg:block absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
        >
          →
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-6 h-1 md:w-8 md:h-1 rounded-full transition-all ${
              index === currentSlide ? "bg-accent2" : "bg-neutral-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

"use client";

import { ReactNode, useState, useEffect } from "react";
import { LogoIcon, LoadingIcon } from "../ui/icons";
import { TradeGiftIcon, CustomerSupportIcon, PayBillsIcon } from "../ui/icons";
import ActionButtonGroup from "@/components/shared/ActionButtonGroup";

interface AuthLayoutProps {
  children: ReactNode;
}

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

export default function AuthLayout({ children }: AuthLayoutProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const ActiveIcon = SLIDES[activeSlide].icon;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-100 flex items-center justify-center">
        <LoadingIcon className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-neutral-100">
      <div className="hidden lg:flex lg:w-1/4 xl:w-1/3 flex-col h-screen sticky top-0">
        <div
          className="flex-1 m-3 rounded-r-xl relative"
          style={{
            backgroundImage: "url(/img/authBanner.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="flex items-center gap-2 p-6">
            <LogoIcon fill="#FFFFFF" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <ActiveIcon className="w-24 h-24 text-white mx-auto" />
            </div>
          </div>

          <div className="absolute bottom-8 left-0 right-0 px-8 w-96">
            <div className="text-left mb-6">
              <h3 className="text-white font-extrabold text-4xl mb-2">
                {SLIDES[activeSlide].title}
              </h3>
              <p className="text-white/70 font-medium text-xl">
                {SLIDES[activeSlide].desc}
              </p>
            </div>

            <div className="flex justify-start space-x-2">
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
        </div>
      </div>

      <main className="flex-1 p-4 md:p-6">
        <div className="flex justify-end mb-4 md:mb-6">
          <ActionButtonGroup className="scale-90 md:scale-100" />
        </div>

        {children}
      </main>
    </div>
  );
}

"use client";

import { Home, CreditCard, Wallet, History, Gift, Settings } from "lucide-react";
import { usePathname } from "next/navigation";

const menuItems = [
  { icon: Home, label: "Dashboard" },
  { icon: CreditCard, label: "Bill Payment" },
  { icon: Wallet, label: "Wallet" },
  { icon: History, label: "Transactions" },
  { icon: Gift, label: "Rewards" },
  { icon: Settings, label: "Settings" },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 z-40 lg:hidden">
      <div className="flex justify-around items-center px-2 py-3">
        {menuItems.slice(0, 4).map((item) => {
          const isActive = pathname.includes(item.label.toLowerCase());
          const Icon = item.icon;
          
          return (
            <button
              key={item.label}
              className={`flex flex-col items-center justify-center p-2 rounded-lg ${
                isActive ? "text-[#0044EE]" : "text-[#1A1A1A5C]"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </button>
          );
        })}
        
        <button className="flex flex-col items-center justify-center p-2 rounded-lg text-[#1A1A1A5C]">
          <div className="w-5 h-5 flex items-center justify-center">
            <span className="text-lg font-bold">•••</span>
          </div>
          <span className="text-xs mt-1 font-medium">More</span>
        </button>
      </div>
    </nav>
  );
}
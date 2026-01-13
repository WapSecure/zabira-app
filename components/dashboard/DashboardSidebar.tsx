"use client";

import {
  Home,
  CreditCard,
  Wallet,
  History,
  Gift,
  Settings,
  Share2,
  QrCode,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { LogoIcon } from "@/components/ui/icons";

const menuItems = [
  { icon: <Home className="w-5 h-5" />, label: "Dashboard" },
  { icon: <CreditCard className="w-5 h-5" />, label: "Bill Payment" },
  { icon: <Wallet className="w-5 h-5" />, label: "Wallet" },
  { icon: <History className="w-5 h-5" />, label: "Transactions" },
  { icon: <Gift className="w-5 h-5" />, label: "Rewards" },
  { icon: <Settings className="w-5 h-5" />, label: "Settings" },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:w-[15%] flex-col fixed left-0 top-0 h-screen bg-white">
      <div className="flex-1 p-6">
        <div className="mb-8">
          <LogoIcon fillColor="#111111" size={120} />
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname.includes(item.label.toLowerCase());
            return (
              <button
                key={item.label}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors
                  ${
                    isActive
                      ? "bg-[#EBF0FF] text-[#0044EE]"
                      : "text-[#1A1A1A5C] hover:bg-[#EBF0FF]/50"
                  }`}
              >
                <div
                  className={isActive ? "text-[#0044EE]" : "text-[#1A1A1A5C]"}
                >
                  {item.icon}
                </div>
                {item.label}
              </button>
            );
          })}
        </nav>

        <div
          className="mt-8 p-4 rounded-lg border border-neutral-200"
          style={{
            background: "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Share2 className="w-4 h-4 text-white" />
            <span className="text-sm font-semibold text-white">
              Refer & Earn
            </span>
          </div>
          <p className="text-xs text-white/80">Start Earning Rewards!</p>
        </div>

        <div className="mt-8">
          <h3 className="text-sm font-semibold mb-3 text-[#819099]">
            Download the Zabira App
          </h3>
          <div className="bg-white border border-neutral-200 rounded-lg p-4 flex flex-col items-center">
            <QrCode className="w-24 h-24 mb-3 text-[#1A1A1AB2]" />
            <p className="text-sm font-medium text-center text-[#1A1A1AB2]">
              Zabira Technologies
            </p>
            <p className="text-xs text-[#819099] mt-1">
              © 2027 All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

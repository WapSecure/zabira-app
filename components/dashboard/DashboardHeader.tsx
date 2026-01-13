import { SaLogoIcon } from "@/components/ui/icons";
import { Bell, Menu } from "lucide-react";
import ActionButtonGroup from "../shared/ActionButtonGroup";

export default function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-neutral-200 px-4 md:px-6 lg:px-8 py-4">
      <div className="flex items-center justify-between">
        <button className="lg:hidden p-2">
          <Menu className="w-6 h-6 text-[#1A1A1A5C]" />
        </button>

        <div className="pl-4 lg:pl-0">
          <h1 className="text-base md:text-lg font-bold text-[#1A1A1A]">
            Hi Jacob 👋🏽
          </h1>
          <p className="text-[#1A1A1A5C] text-sm md:text-base font-medium">
            Buy/Sell BTC, ETH. Start trading now on Zabira
          </p>
        </div>

        <div className="flex items-center gap-3 md:gap-[49px]">
          <div className="hidden md:flex">
            <ActionButtonGroup />
          </div>

          <button className="relative p-2">
            <Bell className="w-5 h-5 text-[#1A1A1A5C]" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#0044EE] text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          <SaLogoIcon className="w-8 h-8 hidden md:block" />
        </div>
      </div>
    </header>
  );
}

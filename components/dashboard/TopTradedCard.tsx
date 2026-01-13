"use client";

import { Button } from "@/components/ui/button";
import {
  BitcoinIcon,
  AmazonIcon,
  EthereumIcon,
  SpotifyIcon,
  TetherIcon,
} from "@/components/ui/icons";
import {
  TrendUpIcon,
  TrendDownIcon,
  RewardIcon,
  LightingIcon,
} from "@/components/ui/icons2";

const COINS = [
  {
    id: 1,
    name: "Bitcoin",
    symbol: "BTC",
    change: 0.54,
    icon: BitcoinIcon,
    color: "#F7931A",
  },
  {
    id: 2,
    name: "Amazon",
    symbol: "AMZN",
    change: -12.09,
    icon: AmazonIcon,
    color: "#FF9900",
  },
  {
    id: 3,
    name: "Ethereum",
    symbol: "ETH",
    change: 2.15,
    icon: EthereumIcon,
    color: "#627EEA",
  },
  {
    id: 4,
    name: "Spotify",
    symbol: "SPOT",
    change: 0.89,
    icon: SpotifyIcon,
    color: "#1ED760",
  },
  {
    id: 5,
    name: "Tether",
    symbol: "USDT",
    change: 0.01,
    icon: TetherIcon,
    color: "#26A17B",
  },
];

export default function TopTradedCard() {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4 md:mb-6">
        <div className="flex items-center gap-2">
          <LightingIcon className="w-5 h-5 text-[#1A1A1A5C]" />
          <h3 className="text-base md:text-lg font-bold text-[#1A1A1A]">
            Top traded assets this week
          </h3>
        </div>
        <Button size="sm" className="rounded-full text-xs md:text-sm">
          Trade Now →
        </Button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {COINS.map((coin) => {
          const Icon = coin.icon;
          return (
            <div
              key={coin.id}
              className="min-w-[100px] sm:min-w-[120px] md:min-w-[130px] h-[100px] md:h-[121px] bg-[#F4F4F5] border border-neutral-200 rounded-xl p-3 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow cursor-pointer"
            >
              <div
                className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center mb-2"
                style={{ backgroundColor: `${coin.color}20` }}
              >
                <Icon
                  className="w-4 h-4 md:w-5 md:h-5"
                  style={{ color: coin.color }}
                />
              </div>
              <h4 className="font-medium text-xs md:text-sm leading-tight mb-1">
                {coin.name}
              </h4>
              <p className="text-xs text-[#1A1A1A5C] mb-2">({coin.symbol})</p>
              <div className="flex items-center">
                <span
                  className={`text-xs font-medium ${
                    coin.change >= 0 ? "text-accent" : "text-error"
                  } mr-1`}
                >
                  {coin.change >= 0 ? "+" : ""}
                  {coin.change}%
                </span>
                {coin.change >= 0 ? (
                  <TrendUpIcon className="w-3 h-3 text-accent" />
                ) : (
                  <TrendDownIcon className="w-3 h-3 text-error" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end mt-6 md:mt-10">
        <button className="flex items-center gap-2 text-sm md:text-base font-medium hover:underline">
          <RewardIcon className="w-4 h-4 md:w-5 md:h-5 text-accent2" />
          <span>Earn Rewards →</span>
        </button>
      </div>
    </div>
  );
}

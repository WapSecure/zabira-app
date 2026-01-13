"use client";

const CURRENCIES = [
  { code: "USD", name: "US Dollar", flag: "🇺🇸" },
  { code: "NGN", name: "Nigerian Naira", flag: "🇳🇬" },
  { code: "GHC", name: "Ghanaian Cedi", flag: "🇬🇭" },
  { code: "KES", name: "Kenyan Shilling", flag: "🇰🇪" },
];

interface CurrencySelectorProps {
  selectedCurrency: string;
  onCurrencyChange: (currency: string) => void;
  containerClassName?: string;
}

export default function CurrencySelector({
  selectedCurrency,
  onCurrencyChange,
  containerClassName = "",
}: CurrencySelectorProps) {
  return (
    <div className={`flex gap-2 overflow-x-auto ${containerClassName}`}>
      {CURRENCIES.map((currency) => (
        <button
          key={currency.code}
          onClick={() => onCurrencyChange(currency.code)}
          className={`flex items-center gap-2 px-3 py-2 rounded-md whitespace-nowrap transition-colors min-w-[80px]
            ${
              selectedCurrency === currency.code
                ? "bg-white text-[#1A1A1A] shadow-sm"
                : "bg-transparent hover:bg-white/50"
            }`}
        >
          <span className="text-sm font-medium">{currency.code}</span>
          <span className="text-sm">{currency.flag}</span>
        </button>
      ))}
    </div>
  );
}

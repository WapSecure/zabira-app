import { Button } from "@/components/ui/button";
import { MerchantIcon } from "@/components/ui/icons";

export default function MerchantCard() {
  return (
    <div
      className="rounded-lg px-6 pt-6 flex-col"
      style={{
        background: "linear-gradient(135deg, #00E8D1 0%, #502DFF 100%)",
      }}
    >
      <div className="flex items-start gap-4">
        <MerchantIcon />

        <div className="flex-1">
          <h4 className="text-xl font-bold text-white mb-2">
            Become a Merchant
          </h4>
          <p className="text-white/70 font-medium text-lg mb-4">
            Get access to APIs and assets for your merchant profile
          </p>
          <Button
            variant="outline"
            className="bg-white hover:bg-white/90 border-white"
          >
            Apply Now →
          </Button>
        </div>
      </div>
    </div>
  );
}

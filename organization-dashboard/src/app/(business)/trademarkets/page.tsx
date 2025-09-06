"use client";
import TradeMarkets from "@/components/editBusiness/TradeMarkets";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function TradeMarketsPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Trade Markets"
          description="Detail your trade and market presence here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <TradeMarkets
          tradeMarket={{
            primaryMarket: "Domestic",
            businessScale: "Local",
            marketDescription: "",
            regions: [],
            tradeVolume: "",
            tradeVolumeUnit: "",
            tradePartners: [],
            tradeCertifications: [],
          }}
          onUpdate={async (tradeMarket) => {
            // TODO: Implement the update logic
            console.log("Updating trade market:", tradeMarket);
          }}
        />
      </div>
    </div>
  );
}

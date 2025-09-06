"use client";
import PlacementOverview from "@/components/editBusiness/PlacementOverview";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function QualityCompliancePage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Placement Overview"
          description="Provide an overview of placements here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <PlacementOverview />
      </div>
    </div>
  );
}

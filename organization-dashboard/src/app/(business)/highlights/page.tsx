"use client";
import Highlights from "@/components/editBusiness/Highlights";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function HighlightsPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Highlights"
          description="Showcase your organization highlights here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <Highlights />
      </div>
    </div>
  );
}

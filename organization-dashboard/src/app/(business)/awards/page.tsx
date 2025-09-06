"use client";
import Awards from "@/components/editBusiness/Awards";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function AwardsPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Awards"
          description="Highlight your awards here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <Awards awards={[]} onUpdate={async () => {}} />
      </div>
    </div>
  );
}

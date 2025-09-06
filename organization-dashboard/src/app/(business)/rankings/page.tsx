"use client";
import Rankings from "@/components/editBusiness/Rankings";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function RankingsPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Rankings"
          description="Showcase your rankings here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <Rankings rankings={[]} onUpdate={async () => {}} />
      </div>
    </div>
  );
}

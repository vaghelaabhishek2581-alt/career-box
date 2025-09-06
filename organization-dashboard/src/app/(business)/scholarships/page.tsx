"use client";
import Scholarships from "@/components/editBusiness/Scholarships";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function StatutoryProfilePage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Scholarships"
          description="Detail available scholarships here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <Scholarships scholarships={[]} onUpdate={async () => {}} />
      </div>
    </div>
  );
}

"use client";
import Buttons from "@/components/editBusiness/Buttons";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function ButtonsPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Buttons"
          description="Manage call-to-action buttons here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <Buttons />
      </div>
    </div>
  );
}

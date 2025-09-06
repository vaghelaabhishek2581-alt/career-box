"use client";
import PageInfo from "@/components/editBusiness/PageInfo";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function InfoPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Page Information"
          description="Manage your page information and settings"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <PageInfo />
      </div>
    </div>
  );
}

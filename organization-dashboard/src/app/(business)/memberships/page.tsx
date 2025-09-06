"use client";
import Memberships from "@/components/editBusiness/Memberships";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function MembershipsPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Memberships"
          description="List your memberships here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <Memberships memberships={[]} onUpdate={async () => {}} />
      </div>
    </div>
  );
}

"use client";
import Locations from "@/components/editBusiness/Locations";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function LocationsPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Locations"
          description="Manage your organization locations here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <Locations />
      </div>
    </div>
  );
}

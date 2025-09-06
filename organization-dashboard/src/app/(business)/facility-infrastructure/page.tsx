"use client";
import FacilityInfrastructure from "@/components/editBusiness/FacilityInfrastructure";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function FacilityInfrastructurePage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Facility Infrastructure"
          description="Detail your facility and infrastructure here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <FacilityInfrastructure />
      </div>
    </div>
  );
}

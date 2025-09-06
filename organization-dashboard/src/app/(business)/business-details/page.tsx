"use client";
import OrganizationDetails from "@/components/editBusiness/OrganizationDetails";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function BusinessDetailsPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Organization Details"
          description="Manage your organization details here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <OrganizationDetails />
      </div>
    </div>
  );
}

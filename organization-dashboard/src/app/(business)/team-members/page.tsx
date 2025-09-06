"use client";
import Team from "@/components/editBusiness/TeamMembers";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function TeamMembersPage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Team Members"
          description="Manage your staff members team or faculty details here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <Team />
      </div>
    </div>
  );
}

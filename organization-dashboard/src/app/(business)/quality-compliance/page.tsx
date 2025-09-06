"use client";
import QualityCompliance from "@/components/editBusiness/QualityCompliance";
import HeaderWithButton from "@/components/general/HeaderWithButton";
export default function QualityCompliancePage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Quality Compliance"
          description="Manage quality and compliance details here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <QualityCompliance
          qualityCompliance={{
            certifications: [],
            standards: [],
            policyStatement: "",
            qualityObjectives: [],
          }}
          onUpdate={async (qualityCompliance) => {
            // TODO: Implement the update logic
            console.log("Updating quality compliance:", qualityCompliance);
          }}
        />
      </div>
    </div>
  );
}

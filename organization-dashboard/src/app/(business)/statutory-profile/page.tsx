"use client";
import StatutoryProfile from "@/components/editBusiness/StatutoryProfile";
import HeaderWithButton from "@/components/general/HeaderWithButton";
import dynamic from "next/dynamic";
function StatutoryProfilePage() {
  return (
    <div className="page-container pt-16 space-y-8">
      <div className="space-y-6">
        <HeaderWithButton
          title="Statutory Profile"
          description="Manage statutory profile information here"
          buttons={[]}
        ></HeaderWithButton>
      </div>
      <div>
        <StatutoryProfile />
      </div>
    </div>
  );
}
export default dynamic(() => Promise.resolve(StatutoryProfilePage), {
  ssr: false
})
// import React from "react";

// const page = () => {
//   return <div>statutory-profile</div>;
// };

// export default page;

import React from "react";
import BusinessInquiry from "@/components/business/InstituteInquiry";
import UserHeader from "@/components/user/UserHeader";

const InquiryBusinessPage = () => {
  return (
    <div className="min-h-screen font-inter antialiased">
      <UserHeader />
      <div className="container mx-auto px-4 py-8 mt-20">
        <BusinessInquiry />
      </div>
    </div>
  );
};

export default InquiryBusinessPage;

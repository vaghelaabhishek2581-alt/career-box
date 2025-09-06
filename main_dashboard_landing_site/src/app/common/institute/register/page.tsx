import React from "react";
import BusinessInquiry from "@/components/business/InstituteInquiry";
import Header from "@/components/common/Header";

const CommonInquiryBusinessPage = () => {
  return (
    <div className="min-h-screen font-inter antialiased">
      <Header />
      <div className="container pt-24 mx-auto px-4 py-8">
        <BusinessInquiry />
      </div>
    </div>
  );
};

export default CommonInquiryBusinessPage;

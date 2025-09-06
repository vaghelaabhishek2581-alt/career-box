import React from 'react';
import BusinessEnroll from '@/components/business/BusinessEnroll';
import UserHeader from "@/components/user/UserHeader"

const EnrollBusinessPage = () => {
  return (
    <div className="min-h-screen font-inter antialiased">
      <UserHeader />
      <div className="container mx-auto px-4 py-8 mt-20">
        <BusinessEnroll />
      </div>
    </div>
  );
};

export default EnrollBusinessPage;

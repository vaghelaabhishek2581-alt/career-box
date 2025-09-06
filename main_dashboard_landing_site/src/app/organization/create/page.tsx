import React from 'react';
import BusinessCreate from '@/components/business/BusinessCreate';
import UserHeader from "@/components/user/UserHeader"

const CreateBusinessPage = () => {
  return (
    <div className="min-h-screen font-inter antialiased">
      <UserHeader />
      <div className="container mx-auto px-4 py-8 mt-20">
        <BusinessCreate />
      </div>
    </div>
  );
};

export default CreateBusinessPage;

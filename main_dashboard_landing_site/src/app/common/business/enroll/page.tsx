import React from 'react';
import BusinessEnroll from '@/components/business/BusinessEnroll';
import Header from '@/components/common/Header';

const CommonEnrollBusinessPage = () => {
  return (
    <div className="min-h-screen font-inter antialiased">
      <Header />
      <div className="container pt-24 mx-auto px-4 py-8">
        <BusinessEnroll />
      </div>
    </div>
  );
};

export default CommonEnrollBusinessPage;

'use client';
import React from 'react';
import {
  PlusIcon
} from '@heroicons/react/24/outline';
import PageHeader from '@/components/common/PageHeader';
const StudentInquiriesList = () => {
  const handleAdd = () => {
    // Implementation of handleAdd function
  };
  return (
    <>
      <div className="space-y-6">
        {/* Page Header */}
        <PageHeader
          title="General Inquiries"
          color="text-[24px] text-blue-600"
          subtitle='Manage general inquiries and support requests'
          buttons={[
            {
              labels: 'Export List',
              klass: 'bg-white text-blue-600 px-4 h-[40px] rounded-md hover:bg-blue-600 hover:text-white transition-colors cursor-pointer "',
              onClick: () => {
              },
            },
            {
              labels: 'Add Inquiry',
              icon: <PlusIcon className="w-5 h-5" />,
              klass: 'bg-blue-600 text-white px-4 h-[40px] rounded-md hover:bg-white hover:text-blue-600 transition-colors cursor-pointer flex justify-start items-center space-x-[10px] ',
              onClick: () => {
                handleAdd
              },
            }
          ]}
        ></PageHeader>
      </div>
    </>
  );
};
export default StudentInquiriesList;

"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, cardHover } from './animations';
import { GraduationCap, Building2 } from 'lucide-react';

const BusinessCreate = () => {
  const pathname = usePathname();
  const basePath = pathname.includes('/common/business') ? '/common/business' : '/business';

  return (
    <motion.div
      className="max-w-4xl mx-auto px-4 py-12"
    >
      <motion.div variants={fadeInUp} className="text-center mb-12">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          Start Creating your Business Page
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Connect with your business community & reach your target audience.
          Choose your suitable business type to get started.
        </p>
      </motion.div>

      <motion.div 
        variants={staggerContainer}
        className="grid md:grid-cols-2 gap-8"
      >
        <motion.div variants={fadeInUp}>
          <Link href={ basePath + `/register`}>
            <motion.div 
              variants={cardHover}
              whileHover="hover"
              className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 mb-6 bg-blue-50 rounded-2xl p-4 group-hover:bg-blue-100 transition-colors duration-300">
                  <GraduationCap className="w-full h-full text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">Educational Institute</h3>
                <p className="text-gray-600 leading-relaxed">
                  Perfect for government-approved schools, colleges & universities looking to expand their reach
                </p>
                <div className="mt-6 inline-flex items-center text-blue-600 font-medium">
                  Register Now
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </Link>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Link href={ basePath + `/enroll`}>
            <motion.div 
              variants={cardHover}
              whileHover="hover"
              className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 mb-6 bg-purple-50 rounded-2xl p-4 group-hover:bg-purple-100 transition-colors duration-300">
                  <Building2 className="w-full h-full text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">Company or Professionals</h3>
                <p className="text-gray-600 leading-relaxed">
                  Ideal for professionals, small, medium & large businesses seeking growth opportunities & expand their reach
                </p>
                <div className="mt-6 inline-flex items-center text-purple-600 font-medium">
                  Enroll Now
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default BusinessCreate;

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

const TermsConditionsPage = () => {
  const sections = [
    {
      title: 'Acceptance of Terms',
      content: `By accessing and using CareerBox's website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree with these terms, please do not use our services.`,
    },
    {
      title: 'User Registration',
      content: `To access certain features of CareerBox, you may need to register for an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate, current, and complete.`,
    },
    {
      title: 'User Conduct',
      content: `You agree to use CareerBox's services only for lawful purposes and in accordance with these Terms. You agree not to use our services:
      • In any way that violates any applicable laws or regulations
      • To impersonate or attempt to impersonate CareerBox, a CareerBox employee, or any other person or entity
      • To engage in any conduct that restricts or inhibits anyone's use or enjoyment of the services`,
    },
    {
      title: 'Intellectual Property Rights',
      content: `The CareerBox platform, including its original content, features, and functionality, is owned by CareerBox and is protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.`,
    },
    {
      title: 'Privacy Policy',
      content: `Your use of CareerBox is also governed by our Privacy Policy. Please review our Privacy Policy, which also governs the site and informs users of our data collection practices.`,
    },
    {
      title: 'User Content',
      content: `Users retain all ownership rights to the content they post on CareerBox. However, by posting content, you grant CareerBox a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and distribute that content.`,
    },
    {
      title: 'Termination',
      content: `We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.`,
    },
    {
      title: 'Limitation of Liability',
      content: `In no event shall CareerBox, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.`,
    },
    {
      title: 'Changes to Terms',
      content: `We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.`,
    },
    {
      title: 'Contact Information',
      content: `If you have any questions about these Terms, please contact us at support@careerbox.in`,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        className="pt-40 pb-16 bg-gradient-to-br from-purple-50 via-white to-blue-50"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1

              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            >
              Terms & Conditions
            </motion.h1>
            <motion.p

              className="text-xl text-gray-600"
            >
              Last updated: March 5, 2025
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Terms Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <motion.div

                className="mb-8"
              >
                <p className="text-gray-600 leading-relaxed">
                  Welcome to CareerBox. These Terms and Conditions outline the rules and regulations for the use of CareerBox's website and services.
                </p>
              </motion.div>

              {sections.map((section) => (
                <motion.div
                  key={section.title}

                  className="mb-12"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsConditionsPage;

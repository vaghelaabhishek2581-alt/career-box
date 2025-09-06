'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Database, Bell, UserCheck, RefreshCw, HelpCircle } from 'lucide-react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

const PrivacyPolicyPage = () => {
  const sections = [
    {
      icon: Shield,
      title: 'Information We Collect',
      content: `We collect information that you provide directly to us, including:
      • Personal Information (name, email address, phone number)
      • Professional Information (education, work experience, skills)
      • Account Information (username, password)
      • Communication preferences
      • Any other information you choose to provide`,
    },
    {
      icon: Lock,
      title: 'How We Use Your Information',
      content: `We use the information we collect to:
      • Provide, maintain, and improve our services
      • Process your transactions and send related information
      • Send you technical notices, updates, security alerts, and support messages
      • Respond to your comments, questions, and requests
      • Develop new products and services
      • Monitor and analyze trends, usage, and activities in connection with our services`,
    },
    {
      icon: Eye,
      title: 'Information Sharing',
      content: `We may share your information with:
      • Service providers who assist in our operations
      • Professional organizations and educational institutions (with your consent)
      • Law enforcement agencies when required by law
      • Other users as part of your public profile
      We will never sell your personal information to third parties.`,
    },
    {
      icon: Database,
      title: 'Data Storage and Security',
      content: `We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.`,
    },
    {
      icon: Bell,
      title: 'Communications',
      content: `We may send you promotional emails about our services, new features, or other updates. You can opt-out of these communications at any time by clicking the "unsubscribe" link in the email or updating your account preferences.`,
    },
    {
      icon: UserCheck,
      title: 'Your Rights',
      content: `You have the right to:
      • Access your personal information
      • Correct inaccurate or incomplete information
      • Request deletion of your information
      • Object to processing of your information
      • Receive your information in a structured format
      • Withdraw consent at any time`,
    },
    {
      icon: RefreshCw,
      title: 'Updates to Privacy Policy',
      content: `We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top of this page.`,
    },
    {
      icon: HelpCircle,
      title: 'Contact Us',
      content: `If you have any questions about this Privacy Policy or our practices, please contact us at:
      Email: privacy@careerbox.in
      Address: 53, World Business House, Ellice Bridge, Ahmedabad, Gujarat, India - 38006`,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        className="pt-40 pb-16 bg-gradient-to-br from-blue-50 via-white to-purple-50"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1

              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            >
              Privacy Policy
            </motion.h1>
            <motion.p

              className="text-xl text-gray-600"
            >
              Last updated: March 5, 2025
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Privacy Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div

              className="mb-12"
            >
              <p className="text-gray-600 leading-relaxed">
                At CareerBox, we take your privacy seriously. This Privacy Policy describes how we collect, use, and handle your personal information when you use our services. By using CareerBox, you agree to the collection and use of information in accordance with this policy.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-12">
              {sections.map((section) => (
                <motion.div
                  key={section.title}

                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <section.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                    </div>
                    <div className="prose prose-lg max-w-none">
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                        {section.content}
                      </p>
                    </div>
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

export default PrivacyPolicyPage;

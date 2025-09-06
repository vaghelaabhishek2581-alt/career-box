'use client';

import React, { useState } from 'react';
import BusinessLayout from '../../components/layouts/AdminLayout';
import { 
  QuestionMarkCircleIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  EnvelopeIcon,
  PhoneIcon,
  DocumentTextIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

const faqs = [
  {
    question: 'How do I manage user permissions?',
    answer: 'To manage user permissions, navigate to the Users section and click on the user you want to modify. You can then assign or revoke permissions using the permissions panel.',
  },
  {
    question: 'How do I add a new course?',
    answer: 'Go to the Courses section and click the "Add New Course" button. Fill in the required information including course title, description, duration, and pricing. You can also upload course materials and set up prerequisites.',
  },
  {
    question: 'How do I process refunds?',
    answer: 'Navigate to the Payments section, find the transaction you want to refund, and click the "Refund" button. You can choose between partial or full refund, and add a reason for the refund.',
  },
  {
    question: 'How do I generate reports?',
    answer: 'Visit the Analytics section and select the type of report you want to generate. You can customize the date range, metrics, and format of the report before downloading.',
  },
  {
    question: 'How do I manage business verifications?',
    answer: 'Go to the Business Management section and find the business that needs verification. You can review their documents and approve or reject their verification request.',
  },
];

const documentation = [
  {
    title: 'Getting Started Guide',
    description: 'Learn the basics of using the admin panel',
    icon: BookOpenIcon,
  },
  {
    title: 'User Management',
    description: 'Complete guide to managing users and permissions',
    icon: DocumentTextIcon,
  },
  {
    title: 'Course Management',
    description: 'How to create and manage courses',
    icon: BookOpenIcon,
  },
  {
    title: 'Payment Processing',
    description: 'Guide to handling payments and refunds',
    icon: DocumentTextIcon,
  },
];

const HelpPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <BusinessLayout>
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="p-6 space-y-8">
          {/* Page Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Help & Support</h1>
            <p className="mt-2 text-gray-600">Find answers to common questions and get support</p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <ChatBubbleLeftRightIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">Live Chat</h3>
              <p className="mt-2 text-gray-600">Chat with our support team</p>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Start Chat
              </button>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <EnvelopeIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">Email Support</h3>
              <p className="mt-2 text-gray-600">Send us an email</p>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Send Email
              </button>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <PhoneIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">Phone Support</h3>
              <p className="mt-2 text-gray-600">Call our support team</p>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Call Now
              </button>
            </div>
          </div>

          {/* Documentation */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Documentation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {documentation.map((doc) => {
                const Icon = doc.icon;
                return (
                  <div key={doc.title} className="bg-white rounded-lg shadow p-6">
                    <Icon className="w-8 h-8 text-blue-600 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">{doc.title}</h3>
                    <p className="mt-2 text-gray-600">{doc.description}</p>
                    <button className="mt-4 text-blue-600 hover:text-blue-700">
                      Read More →
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center"
                  >
                    <span className="text-lg font-medium text-gray-900">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUpIcon className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                    )}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Support */}
          <div className="bg-blue-50 rounded-lg p-6 text-center">
            <QuestionMarkCircleIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900">Still Need Help?</h2>
            <p className="mt-2 text-gray-600">Our support team is here to help you</p>
            <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
};

export default HelpPage; 
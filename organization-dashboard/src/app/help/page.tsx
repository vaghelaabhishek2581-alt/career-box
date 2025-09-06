"use client";

import React, { useState } from "react";
import {
  QuestionMarkCircleIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  MagnifyingGlassIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";

// Sample help data - In real app, this would come from an API
const helpData = {
  categories: [
    {
      id: "getting-started",
      name: "Getting Started",
      icon: AcademicCapIcon,
      articles: [
        {
          id: "gs-1",
          title: "Welcome to Careerbox",
          description: "Learn the basics of using our platform",
          readTime: "5 min read",
        },
        {
          id: "gs-2",
          title: "Setting Up Your Profile",
          description: "Complete your profile to get started",
          readTime: "3 min read",
        },
        {
          id: "gs-3",
          title: "Navigating the Dashboard",
          description: "Understanding the main dashboard features",
          readTime: "4 min read",
        },
      ],
    },
    {
      id: "courses",
      name: "Courses & Learning",
      icon: BookOpenIcon,
      articles: [
        {
          id: "c-1",
          title: "Enrolling in Courses",
          description: "How to enroll and start learning",
          readTime: "3 min read",
        },
        {
          id: "c-2",
          title: "Course Progress Tracking",
          description: "Monitor your learning progress",
          readTime: "4 min read",
        },
        {
          id: "c-3",
          title: "Certificates & Badges",
          description: "Understanding course completion rewards",
          readTime: "3 min read",
        },
      ],
    },
    {
      id: "billing",
      name: "Billing & Subscriptions",
      icon: CurrencyDollarIcon,
      articles: [
        {
          id: "b-1",
          title: "Subscription Plans",
          description: "Overview of available subscription options",
          readTime: "4 min read",
        },
        {
          id: "b-2",
          title: "Payment Methods",
          description: "Managing your payment information",
          readTime: "3 min read",
        },
        {
          id: "b-3",
          title: "Billing History",
          description: "Viewing and downloading invoices",
          readTime: "3 min read",
        },
      ],
    },
    {
      id: "account",
      name: "Account & Settings",
      icon: Cog6ToothIcon,
      articles: [
        {
          id: "a-1",
          title: "Account Security",
          description: "Keeping your account secure",
          readTime: "4 min read",
        },
        {
          id: "a-2",
          title: "Privacy Settings",
          description: "Managing your privacy preferences",
          readTime: "3 min read",
        },
        {
          id: "a-3",
          title: "Notification Preferences",
          description: "Customizing your notification settings",
          readTime: "3 min read",
        },
      ],
    },
  ],
  faqs: [
    {
      id: 1,
      question: "How do I reset my password?",
      answer:
        'To reset your password, go to the login page and click on "Forgot Password". Enter your email address and follow the instructions sent to your inbox.',
    },
    {
      id: 2,
      question: "Can I change my subscription plan?",
      answer:
        "Yes, you can upgrade or downgrade your subscription plan at any time. Go to the Subscription section in your account settings to make changes.",
    },
    {
      id: 3,
      question: "How do I contact support?",
      answer:
        "You can contact our support team through the chat widget, email support@careerbox.com, or by calling our support hotline.",
    },
    {
      id: 4,
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, PayPal, and bank transfers for enterprise accounts.",
    },
  ],
  supportChannels: [
    {
      id: "chat",
      name: "Live Chat",
      description: "Get instant help from our support team",
      icon: ChatBubbleLeftRightIcon,
      availability: "24/7",
      responseTime: "Usually within 5 minutes",
    },
    {
      id: "email",
      name: "Email Support",
      description: "Send us an email for detailed assistance",
      icon: EnvelopeIcon,
      availability: "24/7",
      responseTime: "Within 24 hours",
    },
    {
      id: "phone",
      name: "Phone Support",
      description: "Call us for immediate assistance",
      icon: PhoneIcon,
      availability: "Mon-Fri, 9am-6pm EST",
      responseTime: "Immediate",
    },
  ],
};

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const filteredCategories = helpData.categories
    .map((category) => ({
      ...category,
      articles: category.articles.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.description.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((category) => category.articles.length > 0);

  return (
    <div className="page-container pt-16">
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Help & Support</h1>
          <p className="mt-2 text-gray-600">
            Find answers to your questions and get support
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for help articles..."
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
          </div>
        </div>

        {/* Support Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {helpData.supportChannels.map((channel) => {
            const Icon = channel.icon;
            return (
              <div
                key={channel.id}
                className="bg-white rounded-lg shadow-sm p-6"
              >
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">
                      {channel.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {channel.description}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Available: {channel.availability}</span>
                    <span>Response: {channel.responseTime}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Help Categories */}
        <div className="space-y-6">
          {filteredCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.id} className="bg-white rounded-lg shadow-sm">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h2 className="ml-4 text-xl font-semibold text-gray-900">
                      {category.name}
                    </h2>
                  </div>
                </div>
                <div className="divide-y divide-gray-200">
                  {category.articles.map((article) => (
                    <div key={article.id} className="p-6 hover:bg-gray-50">
                      <h3 className="text-lg font-medium text-gray-900">
                        {article.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-600">
                        {article.description}
                      </p>
                      <div className="mt-2 flex items-center text-sm text-gray-500">
                        <DocumentTextIcon className="w-4 h-4 mr-1" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <QuestionMarkCircleIcon className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="ml-4 text-xl font-semibold text-gray-900">
                Frequently Asked Questions
              </h2>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {helpData.faqs.map((faq) => (
              <div key={faq.id} className="p-6">
                <button
                  className="w-full flex items-center justify-between text-left"
                  onClick={() =>
                    setExpandedFaq(expandedFaq === faq.id ? null : faq.id)
                  }
                >
                  <h3 className="text-lg font-medium text-gray-900">
                    {faq.question}
                  </h3>
                  {expandedFaq === faq.id ? (
                    <ChevronUpIcon className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {expandedFaq === faq.id && (
                  <p className="mt-2 text-gray-600">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

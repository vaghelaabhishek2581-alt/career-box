'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, BarChart, Target, Award, Briefcase, Clock, TrendingUp } from 'lucide-react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

const BusinessPage = () => {
  const benefits = [
    {
      icon: Users,
      title: 'Access Top Talent',
      description: 'Connect with qualified professionals and fresh graduates from top institutions.',
    },
    {
      icon: BarChart,
      title: 'Data-Driven Hiring',
      description: 'Make informed decisions with detailed analytics and candidate insights.',
    },
    {
      icon: Target,
      title: 'Smart Matching',
      description: 'AI-powered matching system to find candidates that fit your requirements perfectly.',
    },
    {
      icon: Clock,
      title: 'Time Efficiency',
      description: 'Streamline your recruitment process and reduce time-to-hire significantly.',
    },
  ];

  const features = [
    {
      icon: Building2,
      title: 'Company Profile',
      description: 'Create a compelling company profile to attract top talent and showcase your culture.',
    },
    {
      icon: Briefcase,
      title: 'Job Postings',
      description: 'Post unlimited job opportunities and reach qualified candidates instantly.',
    },
    {
      icon: Award,
      title: 'Premium Features',
      description: 'Access advanced features like candidate tracking and automated screening.',
    },
    {
      icon: TrendingUp,
      title: 'Growth Analytics',
      description: 'Track your hiring performance and optimize your recruitment strategy.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        className="pt-40 pb-16 bg-gradient-to-br from-purple-50 to-blue-50"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1

              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            >
              Transform Your Business Growth <br /> with CareerBox
            </motion.h1>
            <motion.p

              className="text-xl text-gray-600 mb-8"
            >
              Empower your workforce, enhance productivity, and drive business growth to success
            </motion.p>
            <motion.div

            >
              <a
                href="/common/business/enroll"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
              >
                Get Started
              </a>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose CareerBox for Business?
            </h2>
            <p className="text-lg text-gray-600">
              Discover how CareerBox can revolutionize your hiring process and help you build a stronger team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}

                className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Hiring
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to streamline your recruitment process and find the best talent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <motion.div
                key={feature.title}

                className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Transform Your Hiring Process?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of businesses that trust CareerBox for their hiring needs
            </p>
            <a
              href="/business/enroll"
              className="inline-flex items-center px-8 py-3 border-2 border-white text-base font-medium rounded-full text-purple-600 bg-white hover:bg-gray-100 transition-colors duration-200"
            >
              Get Started Now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BusinessPage;

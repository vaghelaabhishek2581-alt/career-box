'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Users, ChartBar, Award, BookOpen, Target, Clock, Shield, ArrowRight } from 'lucide-react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

const InstitutePage = () => {
  const benefits = [
    {
      icon: Users,
      title: 'Wider Reach',
      description: 'Connect with students and professionals from across India seeking quality education.',
    },
    {
      icon: ChartBar,
      title: 'Analytics Dashboard',
      description: 'Track enrollment metrics, student engagement, and course performance in real-time.',
    },
    {
      icon: Award,
      title: 'Brand Recognition',
      description: `Build your institution's reputation through our trusted educational platform.`,
    },
    {
      icon: BookOpen,
      title: 'Course Management',
      description: 'Easy-to-use tools for managing courses, schedules, and student interactions.',
    },
  ];

  const features = [
    {
      icon: Target,
      title: 'Smart Student Matching',
      description: 'AI-powered system matches your courses with the most suitable candidates.',
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Maintain high educational standards with our quality control measures.',
    },
    {
      icon: Clock,
      title: 'Efficient Administration',
      description: 'Streamline administrative tasks with our automated systems.',
    },
    {
      icon: GraduationCap,
      title: 'Student Success Tracking',
      description: 'Monitor student progress and provide timely support for better outcomes.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        className="pt-40 pb-16 bg-gradient-to-br from-blue-50 to-purple-50"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1

              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            >
              Empower Your Educational Institution
            </motion.h1>
            <motion.p

              className="text-xl text-gray-600 mb-8"
            >
              Join CareerBox to enhance your reach, streamline operations, and provide better educational experiences
            </motion.p>
            <motion.div

              className="flex justify-center space-x-4"
            >
              <a
                href="/common/institute/register"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
              >
                Register Your Institute
                <ArrowRight className="ml-2 w-5 h-5" />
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
              Why Partner with CareerBox?
            </h2>
            <p className="text-lg text-gray-600">
              Discover how CareerBox can help your institution thrive in the digital age
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}

                className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-blue-600" />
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
              Features Designed for Educational Excellence
            </h2>
            <p className="text-lg text-gray-600">
              Tools and features that help you deliver outstanding educational experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <motion.div
                key={feature.title}

                className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-blue-600" />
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
      <section className="py-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Transform Your Institution?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Join leading educational institutions that trust CareerBox
            </p>
            <a
              href="/institute/register"
              className="inline-flex items-center px-8 py-3 border-2 border-white text-base font-medium rounded-full text-blue-600 bg-white hover:bg-gray-100 transition-colors duration-200"
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default InstitutePage;

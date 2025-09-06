'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Globe, Heart, ArrowRight, BookOpen, Briefcase, GraduationCap } from 'lucide-react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

const AboutPage = () => {
  const stats = [
    { number: '10K+', label: 'Active Users' },
    { number: '500+', label: 'Partner Companies' },
    { number: '100+', label: 'Educational Institutes' },
    { number: '95%', label: 'Success Rate' },
  ];

  const journey = [
    {
      year: '2023',
      title: 'The Vision Begins',
      description: 'Inspired by the need to simplify student admissions, we conceived the idea of a platform that provides seamless access to admission-related information.',
    },
    {
      year: '2024',
      title: 'Building the Future',
      description: 'With a clear vision, we officially started developing the CareerBox platform, integrating advanced features to support students, professionals, and businesses.',
    },
    {
      year: '2025',
      title: 'CareerBox Launch',
      description: 'Our platform goes live, empowering students with admission guidance, career development resources, and business growth opportunities.',
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'Career Development',
      description: 'Comprehensive resources and guidance for professional growth',
    },
    {
      icon: Briefcase,
      title: 'Business Solutions',
      description: 'Tailored solutions for companies to enhance workforce capabilities',
    },
    {
      icon: GraduationCap,
      title: 'Educational Programs',
      description: 'Partnerships with leading institutions for quality education',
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
              Empowering Careers, <br />Transforming Lives
            </motion.h1>
            <motion.p
              className="text-xl text-gray-600 mb-8"
            >
              CareerBox is revolutionizing the way professionals, businesses, and educational institutions connect and grow together.
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                className="text-center"
              >
                <div className="text-4xl font-bold text-purple-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gradient-to-br from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl leading-relaxed mb-12">
              To revolutionize career development by creating a seamless ecosystem where talent, opportunity, and education converge. We&apos;re committed to empowering individuals with the tools and connections they need to build successful careers.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  className="text-center"
                >
                  <feature.icon className="w-12 h-12 mx-auto mb-4 text-blue-200" />
                  <h3 className="text-xl font-medium mb-2">{feature.title}</h3>
                  <p className="text-sm opacity-90">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Journey</h2>
            <div className="space-y-12">
              {journey.map((milestone) => (
                <motion.div
                  key={milestone.year}
                  className="flex items-center space-x-8"
                >
                  <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-purple-600">{milestone.year}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div

              className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl"
            >
              <Heart className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">Passion</h3>
              <p className="text-gray-600">
                We are passionate about transforming careers and empowering individuals to reach their full potential.
              </p>
            </motion.div>

            <motion.div

              className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl"
            >
              <Target className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in everything we do, from user experience to educational content.
              </p>
            </motion.div>

            <motion.div

              className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl"
            >
              <Globe className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600">
                We continuously innovate to provide cutting-edge solutions for career development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Career?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Join CareerBox today and take the first step towards your professional growth
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/signup"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a
                href="/common/contact"
                className="inline-flex items-center px-8 py-3 border border-purple-600 text-base font-medium rounded-full text-purple-600 hover:bg-purple-50 transition-colors duration-200"
              >
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;

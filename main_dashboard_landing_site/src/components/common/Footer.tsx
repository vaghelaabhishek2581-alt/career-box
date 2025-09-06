'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/common/about' },
        { name: 'Contact', href: '/common/contact' },
        { name: 'For Business', href: '/common/business' },
        { name: 'For Institutes', href: '/common/institute' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Terms & Conditions', href: '/common/termsconditions' },
        { name: 'Privacy Policy', href: '/common/privacypolicy' },
      ],
    },
    {
      title: 'Contact',
      items: [
        { icon: Mail, text: 'support@careerbox.in' },
        { icon: Phone, text: '+91 9898-43-6995' },
        { icon: MapPin, text: '53, World Business House, Ellice Bridge, Ahmedabda, Gujarat, India - 38006' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                CareerBox
              </h1>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Empowering careers through innovative connections between professionals, businesses, and educational institutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-400 hover:text-purple-600 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-6">
              <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-4">
                {section.links?.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-purple-600 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                {section.items?.map((item, index) => (
                  <li key={index} className="flex items-center space-x-2 text-gray-600 text-sm">
                    <item.icon className="w-4 h-4 text-gray-400" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} CareerBox. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

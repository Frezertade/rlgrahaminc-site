// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Navigation } from 'lucide-react';

export default function LocationMap() {
  return (
    <section className="bg-white py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <img src="/images/logo.png" alt="Rlgrahaminc Logo" className="h-12" />
          <h2 className="text-2xl font-heading text-color-primary">Visit Us</h2>
        </header>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-color-secondary text-white p-6 rounded-lg shadow-lg"
        >
          <div className="flex items-center mb-4">
            <MapPin className="w-6 h-6 mr-2" aria-hidden="true" />
            <span>No address available</span>
          </div>
          <div className="flex items-center mb-4">
            <Clock className="w-6 h-6 mr-2" aria-hidden="true" />
            <span>Hours: Mon-Fri 9AM - 5PM</span>
          </div>
          <motion.a
            whileHover={{ scale: 1.05 }}
            className="flex items-center text-color-accent mt-4"
            href="#"
          >
            <Navigation className="w-6 h-6 mr-2" aria-hidden="true" />
            Get Directions
          </motion.a>
        </motion.div>
        <iframe
          className="w-full h-64 mt-8 rounded-lg shadow-lg"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0864900149677!2d144.9630583159042!3d-37.81421797975179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce6e0!2sRlgrahaminc!5e0!3m2!1sen!2sus!4v1630500000000!5m2!1sen!2sus"
          title="Rlgrahaminc Location"
          allowFullScreen
          aria-hidden="false"
          tabIndex={0}
        ></iframe>
      </div>
    </section>
  );
}
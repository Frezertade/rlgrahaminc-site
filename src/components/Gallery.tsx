// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

export default function Gallery() {
  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-4">
        <header className="flex justify-between items-center mb-8">
          <img src="/images/logo.png" alt="Rlgrahaminc Logo" className="w-24" />
          <h1 className="font-space-grotesk text-3xl text-color-primary">Our Gallery</h1>
        </header>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, staggerChildren: 0.2 }}
        >
          <motion.div
            className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="/images/general1.jpg"
              alt="General Image 1"
              className="w-full h-64 object-cover"
            />
          </motion.div>
          <motion.div
            className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="/images/general2.jpg"
              alt="General Image 2"
              className="w-full h-80 object-cover"
            />
          </motion.div>
          <motion.div
            className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="/images/general3.jpg"
              alt="General Image 3"
              className="w-full h-72 object-cover"
            />
          </motion.div>
          <motion.div
            className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="/images/general4.jpg"
              alt="General Image 4"
              className="w-full h-64 object-cover"
            />
          </motion.div>
          <motion.div
            className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="/images/general5.jpg"
              alt="General Image 5"
              className="w-full h-80 object-cover"
            />
          </motion.div>
          <motion.div
            className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="/images/general6.jpg"
              alt="General Image 6"
              className="w-full h-72 object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
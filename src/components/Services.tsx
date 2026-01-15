// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Settings, Cog } from 'lucide-react';

export default function ServicesGrid() {
  return (
    <section className="bg-white text-color-primary font-body">
      <header className="flex items-center justify-between p-4 bg-color-secondary">
        <img src="/images/logo.png" alt="Rlgrahaminc Logo" className="h-10" />
        <h1 className="text-lg font-heading text-accent">Our Services</h1>
      </header>
      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          className="bg-color-primary text-white rounded-lg shadow-lg p-6 text-center cursor-pointer hover:shadow-xl transition-shadow duration-300"
          whileHover={{ scale: 1.05 }}
        >
          <Wrench className="mx-auto mb-4" size={40} />
          <h2 className="text-xl font-heading mb-2">Service 1</h2>
          <p className="text-muted">Description of Service 1 goes here. Engaging and informative.</p>
        </motion.div>
        <motion.div 
          className="bg-color-primary text-white rounded-lg shadow-lg p-6 text-center cursor-pointer hover:shadow-xl transition-shadow duration-300"
          whileHover={{ scale: 1.05 }}
        >
          <Settings className="mx-auto mb-4" size={40} />
          <h2 className="text-xl font-heading mb-2">Service 2</h2>
          <p className="text-muted">Description of Service 2 goes here. Engaging and informative.</p>
        </motion.div>
        <motion.div 
          className="bg-color-primary text-white rounded-lg shadow-lg p-6 text-center cursor-pointer hover:shadow-xl transition-shadow duration-300"
          whileHover={{ scale: 1.05 }}
        >
          <Cog className="mx-auto mb-4" size={40} />
          <h2 className="text-xl font-heading mb-2">Service 3</h2>
          <p className="text-muted">Description of Service 3 goes here. Engaging and informative.</p>
        </motion.div>
      </div>
    </section>
  );
}
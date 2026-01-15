// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center h-screen bg-background">
      <header className="absolute top-0 left-0 w-full p-4 flex justify-between items-center">
        <img src="/images/logo.png" alt="Rlgrahaminc Logo" className="h-12" />
        <nav>
          <ul className="flex space-x-4 text-muted">
            <li><a href="#services" className="hover:text-accent">Services</a></li>
            <li><a href="#contact" className="hover:text-accent">Contact</a></li>
          </ul>
        </nav>
      </header>
      <motion.div 
        className="text-center px-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-heading text-primary mb-4">Rlgrahaminc</h1>
        <p className="text-xl font-body text-muted mb-6">Professional general Services</p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition duration-300">
            Learn More
          </button>
          <button className="ml-4 bg-accent text-white px-6 py-2 rounded-lg hover:bg-secondary transition duration-300">
            Contact Us
          </button>
        </motion.div>
        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <Wrench className="text-accent w-12 h-12" aria-label="Service Icon" />
        </motion.div>
      </motion.div>
    </section>
  );
}
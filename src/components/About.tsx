// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

export default function About() {
  return (
    <section className="bg-background text-text-color font-body">
      <header className="flex items-center justify-between p-6 bg-secondary text-white">
        <img src="/images/logo.png" alt="Rlgrahaminc Logo" className="h-10" />
      </header>
      <div className="flex flex-col lg:flex-row items-center justify-between p-8 lg:p-16 space-y-8 lg:space-y-0">
        <motion.div
          className="flex-1 space-y-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-heading font-bold text-primary">
            About Rlgrahaminc
          </h1>
          <p className="text-lg text-muted">
            About our business...
          </p>
        </motion.div>
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Wrench className="w-24 h-24 text-accent" />
        </motion.div>
      </div>
    </section>
  );
}
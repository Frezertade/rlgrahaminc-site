// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactForm() {
  return (
    <section className="flex flex-col md:flex-row items-center bg-background p-8 rounded-lg shadow-lg">
      <div className="flex-1 mb-8 md:mb-0">
        <img src="/images/logo.png" alt="Rlgrahaminc Logo" className="h-16 mb-4" />
        <h2 className="text-3xl font-heading text-color-primary mb-4">Contact Us</h2>
        <p className="text-md text-color-muted mb-4">
          We would love to hear from you! Please fill out the form to get in touch.
        </p>
        <div className="flex items-center mb-2">
          <Mail className="text-color-accent mr-2" />
          <span className="text-color-text">contact@example.com</span>
        </div>
        <div className="flex items-center mb-2">
          <Phone className="text-color-accent mr-2" />
          <span className="text-color-text">(555) 123-4567</span>
        </div>
        <div className="flex items-center">
          <MapPin className="text-color-accent mr-2" />
          <span className="text-color-text">Main Street, City, State</span>
        </div>
      </div>
      <motion.form
        className="flex-1 bg-white p-6 rounded-lg shadow-md"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-color-muted mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            className="w-full p-2 border border-color-muted rounded focus:outline-none focus:ring-2 focus:ring-color-primary"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-color-muted mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full p-2 border border-color-muted rounded focus:outline-none focus:ring-2 focus:ring-color-primary"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="block text-sm font-medium text-color-muted mb-1">
            Message
          </label>
          <textarea
            id="message"
            rows={4}
            className="w-full p-2 border border-color-muted rounded focus:outline-none focus:ring-2 focus:ring-color-primary"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="w-full py-2 px-4 bg-color-primary text-white font-bold rounded hover:bg-color-accent transition"
        >
          Send Message
        </motion.button>
      </motion.form>
    </section>
  );
}
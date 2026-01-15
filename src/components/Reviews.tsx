// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

interface Testimonial {
  name: string;
  position: string;
  message: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'John Doe',
    position: 'CEO of ExampleCorp',
    message: 'Rlgrahaminc provided unparalleled service and expertise. Our project was completed on time and exceeded expectations.',
    image: '/images/john.jpg',
  },
  {
    name: 'Jane Smith',
    position: 'Marketing Director at Innovate',
    message: 'Working with Rlgrahaminc was a fantastic experience. Their team is professional, knowledgeable, and attentive to our needs.',
    image: '/images/jane.jpg',
  },
  {
    name: 'Michael Brown',
    position: 'CTO of TechSolutions',
    message: 'The innovative solutions provided by Rlgrahaminc were instrumental in our company’s growth. I highly recommend their services.',
    image: '/images/michael.jpg',
  },
  {
    name: 'Emily Johnson',
    position: 'COO of StartUpX',
    message: 'Rlgrahaminc’s dedication to quality and customer satisfaction is unmatched. They are a true partner in our success.',
    image: '/images/emily.jpg',
  },
  {
    name: 'David Lee',
    position: 'Founder of GreenTech',
    message: 'The team at Rlgrahaminc is exceptional. Their insights and execution were key to our successful product launch.',
    image: '/images/david.jpg',
  },
];

export default function Reviews() {
  return (
    <section className="bg-white p-8">
      <header className="flex justify-between items-center mb-8">
        <img src="/images/logo.png" alt="Rlgrahaminc Logo" className="h-10" />
        <Wrench className="text-accent" size={24} />
      </header>
      <motion.div
        className="flex overflow-x-auto space-x-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="flex-none w-80 bg-secondary text-white p-6 rounded-lg shadow-lg"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="flex items-center mb-4">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full mr-4"
              />
              <div>
                <h3 className="font-heading text-lg">{testimonial.name}</h3>
                <p className="text-muted text-sm">{testimonial.position}</p>
              </div>
            </div>
            <p className="text-sm">{testimonial.message}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
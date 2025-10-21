import React from 'react';
import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';

const About = () => {
  return (
    <>
      <Navbar />

      <section className="py-16 px-6 bg-gradient-to-br from-white to-gray-50 text-gray-800">
        <div className="max-w-5xl mx-auto">

          <motion.h1 
            className="text-5xl font-extrabold text-center text-indigo-600 mb-10"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About FitBookPro.ai
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg leading-relaxed space-y-6"
          >
            <p>
              <strong>FitBookPro.ai</strong> is your ultimate AI-powered eBook creation platform. Whether you're a fitness coach, entrepreneur, marketer, educator—or just someone with a story to tell—we help you create beautiful, professional eBooks without writing or design experience.
            </p>

            <p>
              Simply describe your idea, and our advanced AI writes structured chapters, formats your layout, and prepares your eBook for instant download in PDF or EPUB. It's publishing made effortless.
            </p>

            <p>
              From fitness guides and business blueprints to children's books and lead magnets, FitBookPro adapts to your vision and helps you launch faster than ever.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-12"
          >
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">Why Choose FitBookPro?</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700 text-base">
              <li className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
                <strong>🚀 Instant AI Writing:</strong> Generate content from just a prompt.
              </li>
              <li className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
                <strong>🎨 Branding Ready:</strong> Add your name, logo, and custom styling.
              </li>
              <li className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
                <strong>📥 One-Click Export:</strong> Download your book as PDF or EPUB.
              </li>
              <li className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
                <strong>📚 Any Topic:</strong> Fitness, business, children’s stories, and more.
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-16 text-center"
          >
            <a
              href="/"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition transform hover:scale-105"
            >
              ✨ Start Your eBook Now
            </a>
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default About;

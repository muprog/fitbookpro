import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "What is FitBookPro.ai?",
    answer:
      "FitBookPro.ai is an AI-powered platform that helps anyone create professional-quality eBooks in minutes—whether you're a coach, author, marketer, or entrepreneur."
  },
  {
    question: "Do I need writing or design experience?",
    answer:
      "Not at all! Just enter your topic or idea, and FitBookPro.ai will generate structured content, format it beautifully, and let you export it instantly."
  },
  {
    question: "Can I monetize the eBooks I create?",
    answer:
      "Yes! You retain full rights to all content generated. You can sell, publish, or distribute your eBooks anywhere you like."
  },
  {
    question: "Is there a free trial?",
    answer:
      "Absolutely. You get a 7-day free trial with full access to premium features so you can try everything before upgrading."
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer:
      "Yes. Cancel any time from your dashboard. Your access continues until the end of your billing cycle, no hidden fees."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section
  id="faq"
  className="bg-gradient-to-br from-white to-gray-50 py-20 px-6"
>

    <section className="bg-gradient-to-br from-white to-gray-50 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center text-indigo-600 mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full text-left px-6 py-5 flex justify-between items-center group hover:bg-indigo-50 transition"
              >
                <span className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                  {faq.question}
                </span>
                <span className="text-2xl text-indigo-500 group-hover:rotate-180 transform transition">
                  {activeIndex === index ? '−' : '+'}
                </span>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    className="px-6 pb-5 text-gray-600"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </section>
  );
};

export default FAQ;

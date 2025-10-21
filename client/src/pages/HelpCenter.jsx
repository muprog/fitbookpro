import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';
import Navbar from '../components/Navbar'; // Adjust path if needed
import Footer from '../components/Footer';

const faqs = [
  {
    question: 'How do I create an eBook?',
    answer:
      'To create an eBook, go to your dashboard and click on "Create New eBook". Fill in the title, author name, number of chapters, and optionally upload a cover.',
  },
  {
    question: 'Can I use my own book cover?',
    answer:
      'Yes, you can upload your own book cover image and add styled text using our cover editor before generating the PDF.',
  },
  {
    question: 'Is there a limit on chapters?',
    answer:
      'Free users can generate up to 2 chapters. Upgrade to a premium plan for unlimited chapters.',
  },
  {
    question: 'How do I download my eBook?',
    answer:
      'Once your book is generated, click on "Save & Download PDF" to download the full book, including the cover and all content.',
  },
  {
    question: 'Can I edit a saved book?',
    answer:
      'Currently, editing a saved book is not supported. We recommend generating a new version with the changes you want.',
  },
];

export default function HelpCenter() {
  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-10 text-center">
          <HelpCircle className="w-12 h-12 text-blue-600 mx-auto mb-2" />
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Help Center</h1>
          <p className="text-gray-600">Frequently Asked Questions & Support</p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 hover:shadow-md transition"
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {faq.question}
              </h2>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-700 mb-4">Still need help?</p>
          <Link
            to="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Contact Support
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

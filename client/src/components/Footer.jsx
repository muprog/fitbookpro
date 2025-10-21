import React from 'react';
import {
  FaFacebookF,
  FaInstagram,
} from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';
import { FaXTwitter } from 'react-icons/fa6';


const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-zinc-900 to-gray-900 text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo & Description */}
        <div className="space-y-3">
          <h2 className="text-2xl font-extrabold text-green-400">FitBook Pro</h2>
          <p className="text-sm">
            Your AI-powered eBook generator. Create, customize, and publish with ease.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {['About', 'Pricing', 'FAQ', 'Contact'].map((link) => (
              <li key={link}>
                <a
                  href={link === 'FAQ' ? '/#faq' : `/${link.toLowerCase()}`}
                  className="hover:text-green-400 transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Resources</h3>
          <ul className="space-y-2 text-sm">
            {['Blog', 'Help Center', 'Terms of Service', 'Privacy Policy'].map((res) => (
              <li key={res}>
                <a
                  href={`/${res.toLowerCase().replace(/\s/g, '-')}`}
                  className="hover:text-green-400 transition-colors duration-200"
                >
                  {res}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social & Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Connect with Us</h3>
          <div className="flex space-x-4 mb-4">
            
            <a
              href="https://facebook.com/fitbookproai/"
              className="p-2 bg-gray-800 rounded-full hover:bg-green-400 hover:text-gray-900 transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/fitbookpro.ai/"
              className="p-2 bg-gray-800 rounded-full hover:bg-green-400 hover:text-gray-900 transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://tiktok.com/@fitbookpro"
              className="p-2 bg-gray-800 rounded-full hover:bg-green-400 hover:text-gray-900 transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiTiktok />
            </a>
            <a
  href="https://twitter.com/fitbookpro"
  className="p-2 bg-gray-800 rounded-full hover:bg-green-400 hover:text-gray-900 transition-colors duration-200"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaXTwitter />
</a>

          </div>
          <p className="text-sm">
            <strong>Email:</strong>{' '}
            <a
              href="mailto:support@fitbookpro.com"
              className="hover:text-green-400 transition-colors duration-200"
            >
              support@fitbookpro.com
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
        © {year} FitBookPro. All rights reserved. Developed by{' '}
        <a
          href="https://addiswebsite.com"
          className="hover:text-green-400 transition-colors duration-200"
        >
          Addiswebsite.com
        </a>
      </div>
    </footer>
  );
};

export default Footer;

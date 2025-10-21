import React from 'react';
import Navbar from '../components/Navbar'; // Adjust the path if needed
import Footer from '../components/Footer';

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Privacy Policy</h1>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-6 text-gray-700">
          <section>
            <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
            <p>
              We are committed to protecting your privacy. This policy explains how we collect, use, and safeguard your
              personal information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">2. Information We Collect</h2>
            <p>
              We collect information you provide during registration, such as your name, email, and any data related to
              your generated content (e.g., book titles, text, uploaded images).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">3. How We Use Your Information</h2>
            <p>
              Your data is used to provide and improve our services, personalize your experience, send notifications, and
              maintain account security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">4. Data Sharing</h2>
            <p>
              We do not sell or share your personal data with third parties except for service providers who help operate
              our platform (e.g., hosting, analytics) under confidentiality agreements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">5. Data Security</h2>
            <p>
              We use secure technologies and best practices to protect your data. However, no system can guarantee 100%
              security, and you use the service at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">6. Your Rights</h2>
            <p>
              You may request access, correction, or deletion of your data at any time. Contact us if you wish to exercise
              these rights.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">7. Cookies</h2>
            <p>
              We use cookies to remember preferences, analyze site traffic, and personalize content. You can disable cookies
              in your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy. Any changes will be posted on this page with the updated effective date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">9. Contact Us</h2>
            <p>
              If you have questions or concerns about your data or this policy, please{' '}
              <a href="/contact" className="text-blue-600 hover:underline">
                contact our support team
              </a>
              .
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}

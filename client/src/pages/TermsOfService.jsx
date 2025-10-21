import React from 'react';
import Navbar from '../components/Navbar'; // Adjust path as needed
import Footer from '../components/Footer';

export default function TermsOfService() {
  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Terms of Service</h1>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-6 text-gray-700">
          <section>
            <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
            <p>
              By accessing and using our platform, you agree to be bound by these Terms of Service. If you do not agree,
              please do not use our website or services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">2. Use of the Service</h2>
            <p>
              You may use our services to create eBooks for personal or commercial use. You are responsible for ensuring
              the content you generate does not infringe on the rights of others.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">3. User Accounts</h2>
            <p>
              You must provide accurate information when creating an account. You are responsible for maintaining the
              confidentiality of your login credentials.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">4. Intellectual Property</h2>
            <p>
              All content generated using our AI tools is owned by you. However, our platform, including software and
              designs, remains the property of the company.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">5. Limitations</h2>
            <p>
              We reserve the right to limit or terminate access to the service if you violate these terms or misuse the
              platform in any way.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">6. Changes to Terms</h2>
            <p>
              We may update these Terms of Service at any time. Changes will be posted on this page with a revised
              effective date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">7. Contact Us</h2>
            <p>
              If you have any questions about these terms, please contact us through our{' '}
              <a href="/contact" className="text-blue-600 hover:underline">
                contact page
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

// src/pages/Cancel.jsx
import { Link } from 'react-router-dom';

export default function CancelPayment() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-white">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-2">Payment Cancelled</h1>
        <p className="text-gray-700 mb-4">You have canceled the payment. No changes were made.</p>
        <Link
          to="/"
          className="text-blue-600 hover:underline font-medium"
        >
          ← Go back to homepage
        </Link>
      </div>
    </div>
  );
}

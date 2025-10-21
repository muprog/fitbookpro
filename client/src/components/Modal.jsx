// src/components/Modal.jsx
import React from 'react';
import { X } from 'lucide-react'; // Optional: Requires lucide-react installed

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          onClick={onClose}
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          {title}
        </h2>

        {/* Modal Content */}
        <div className="text-gray-700 text-center mb-6">{children}</div>

        {/* Action Button */}
        <div className="flex justify-center">
          <button
            onClick={onClose}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full font-medium transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

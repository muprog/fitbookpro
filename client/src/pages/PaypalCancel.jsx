import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PaypalCancel() {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to pricing or home after 5 seconds
    const timer = setTimeout(() => {
      navigate('/pricing'); // Change this path if your pricing page is different
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-red-50">
      <h1 className="text-4xl font-bold text-red-700 mb-4">Payment Cancelled</h1>
      <p className="text-lg text-red-600 mb-6">
        You cancelled the payment. You will be redirected shortly.
      </p>
      <p className="text-sm text-red-500">If you are not redirected, click <button className="text-blue-600 underline" onClick={() => navigate('/pricing')}>here</button>.</p>
    </div>
  );
}

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PaypalSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to dashboard or home after 5 seconds
    const timer = setTimeout(() => {
      navigate('/dashboard'); // Change this path if your dashboard has a different route
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-green-50">
      <h1 className="text-4xl font-bold text-green-700 mb-4">Payment Successful!</h1>
      <p className="text-lg text-green-600 mb-6">
        Thank you for your purchase. You will be redirected shortly.
      </p>
      <p className="text-sm text-green-500">If you are not redirected, click <button className="text-blue-600 underline" onClick={() => navigate('/dashboard')}>here</button>.</p>
    </div>
  );
}

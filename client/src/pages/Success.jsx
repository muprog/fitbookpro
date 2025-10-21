// src/pages/Success.jsx
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function Success() {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const handleSuccess = async () => {
      const sessionId = searchParams.get('session_id');
      if (!sessionId) {
        setMessage('Missing session ID.');
        setLoading(false);
        return;
      }

      const {
        data: { user },
        error
      } = await supabase.auth.getUser();

      if (error || !user) {
        setMessage('You must be logged in.');
        setLoading(false);
        return;
      }

      // Default: assign 'pro' role
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ role: 'pro' })
        .eq('id', user.id);

      if (updateError) {
        setMessage('Error updating user role.');
      } else {
        setMessage('🎉 Success! Your plan has been activated.');
      }

      setLoading(false);
    };

    handleSuccess();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-white">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-2">Payment Success</h1>
        <p className="text-gray-700">{loading ? 'Checking your subscription...' : message}</p>
      </div>
    </div>
  );
}

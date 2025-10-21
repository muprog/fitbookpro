import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Affiliate = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
    }));

    function animate() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > width) p.dx *= -1;
        if (p.y < 0 || p.y > height) p.dy *= -1;
      });
      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animated-gradient {
          background: linear-gradient(270deg, #0f172a, #1e3a8a, #2563eb, #7c3aed, #0f172a);
          background-size: 1000% 1000%;
          animation: gradientShift 15s ease infinite;
        }

        .fade-in {
          animation: fadeIn 0.8s ease-out both;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        canvas {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 0;
          pointer-events: none;
        }

        .affiliate-content {
          position: relative;
          z-index: 10;
          max-width: 900px;
          margin: 0 auto;
          padding: 0 1rem;
          box-sizing: border-box;
          /* Add top padding to avoid overlap on small screens */
          padding-top: 3.5rem;
        }

        .back-home-link {
          position: fixed;
          top: 1rem;
          right: 1rem;
          background: rgba(255 255 255 / 0.2);
          color: #d0d7ff;
          padding: 0.6rem 1.2rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 700;
          text-decoration: none;
          transition: background-color 0.3s ease, color 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          z-index: 20;
          user-select: none;
          white-space: nowrap;
          max-width: calc(100% - 2rem);
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .back-home-link:hover {
          background: rgba(255 255 255 / 0.4);
          color: white;
        }

        .back-home-link svg {
          width: 16px;
          height: 16px;
          stroke-width: 2;
          stroke: currentColor;
          flex-shrink: 0;
        }

        /* Responsive tweaks */
        @media (max-width: 768px) {
          .affiliate-content {
            padding-top: 3rem; /* slightly less */
            padding-left: 1rem;
            padding-right: 1rem;
          }

          .back-home-link {
            position: relative; /* switch to relative for small screens */
            top: auto;
            right: auto;
            margin-bottom: 1rem;
            max-width: 100%;
            padding: 0.5rem 1rem;
            font-size: 0.8rem;
            white-space: normal;
            justify-content: center;
          }
        }

        @media (max-width: 400px) {
          .back-home-link {
            font-size: 0.7rem;
            padding: 0.4rem 0.8rem;
          }
        }
      `}</style>

      <canvas ref={canvasRef} />

      <section className="min-h-screen w-full animated-gradient flex flex-col items-center justify-center py-20 relative overflow-visible px-4">
        <div className="affiliate-content fade-in">
          <Link to="/" className="back-home-link" aria-label="Go back to Home">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Go back to Home
          </Link>

          <h1 className="text-4xl font-bold text-center mb-6 text-white">
            Become an Affiliate
          </h1>

          <p className="text-lg text-center text-indigo-100 mb-10">
            Partner with us and start earning money by promoting our products. It’s simple, free, and rewarding.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12 text-indigo-100">
            <div>
              <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Sign up to get your unique referral link</li>
                <li>Share your link on social media, blogs, or websites</li>
                <li>Earn commissions when people buy through your link</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-4">Why Join Us?</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Generous commission structure</li>
                <li>Thousands of popular products</li>
                <li>Real-time tracking and reporting</li>
                <li>Reliable monthly payouts</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/affiliate-signup"
              className="bg-white text-indigo-800 text-lg px-6 py-3 rounded-lg shadow hover:bg-indigo-100 transition duration-300 font-semibold"
            >
              Join Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Affiliate;

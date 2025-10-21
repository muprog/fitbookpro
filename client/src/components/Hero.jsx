import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const phrases = [
    'Build Stunning eBooks with AI',
    'Generate in Minutes, Not Hours',
    'Export High-Quality Designs',
    'Perfect for Coaches & Creators',
  ];
  const speed = 80;
  const pause = 2000;

  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timeout;

    if (!isDeleting && charIndex < currentPhrase.length) {
      timeout = setTimeout(() => {
        setText((prev) => prev + currentPhrase[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, speed);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setText((prev) => prev.slice(0, -1));
        setCharIndex((prev) => prev - 1);
      }, speed / 2);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(!isDeleting);
        if (!isDeleting) {
          // pause before deleting
          timeout = setTimeout(() => setIsDeleting(true), pause);
        } else {
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }, pause);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, phrases]);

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

        .cursor {
          display: inline-block;
          width: 1px;
          height: 1em;
          background: white;
          margin-left: 2px;
          animation: blink 1s step-end infinite;
        }

        @keyframes blink {
          from, to { opacity: 0; }
          50% { opacity: 1; }
        }

        canvas {
          position: absolute;
          top: 0;
          left: 0;
          z-index: 0;
          pointer-events: none;
        }

        .content {
          position: relative;
          z-index: 10;
        }
      `}</style>

      <canvas id="particles"></canvas>

      <section className="w-full h-screen animated-gradient flex items-center justify-center px-6 relative overflow-hidden">
        <div className="max-w-4xl text-center text-white content">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            {text}
            <span className="cursor" />
          </h1>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            FitBookPro helps you generate beautiful, high-quality eBooks in minutes — perfect for content creators, coaches, educators, and marketers.
          </p>
          <div className="flex justify-center flex-wrap gap-4">
            <Link to="/auth">
              <button className="bg-indigo-600 hover:bg-indigo-700 transition px-6 py-3 rounded-xl text-lg font-semibold shadow-lg">
                Get Started
              </button>
            </Link>
            <Link to="/pricing">
              <button className="bg-white text-indigo-700 hover:bg-indigo-100 transition border border-indigo-600 px-6 py-3 rounded-xl text-lg font-semibold shadow-sm">
                View Pricing
              </button>
            </Link>
          </div>
        </div>
      </section>

      <script dangerouslySetInnerHTML={{
        __html: `
          const canvas = document.getElementById('particles');
          const ctx = canvas.getContext('2d');
          let width = window.innerWidth;
          let height = window.innerHeight;
          canvas.width = width;
          canvas.height = height;

          const particles = Array.from({length: 60}, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 2 + 1,
            dx: (Math.random() - 0.5) * 0.5,
            dy: (Math.random() - 0.5) * 0.5,
            color: 'hsl(' + Math.random() * 360 + ', 70%, 60%)'
          }));

          function animate() {
            ctx.clearRect(0, 0, width, height);
            for (const p of particles) {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
              ctx.fillStyle = p.color;
              ctx.fill();
              p.x += p.dx;
              p.y += p.dy;
              if (p.x < 0 || p.x > width) p.dx *= -1;
              if (p.y < 0 || p.y > height) p.dy *= -1;
            }
            requestAnimationFrame(animate);
          }
          animate();

          window.addEventListener('resize', () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
          });
        `
      }} />
    </>
  );
}

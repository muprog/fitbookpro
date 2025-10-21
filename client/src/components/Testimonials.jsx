import React, { useRef, useEffect } from 'react';

const testimonials = [
  {
    name: "Dagmawi Demelash",
    title: "Web & Mobile App Developer",
    quote:
      "FitBookPro turned my ideas into a professional eBook within minutes. The AI is surprisingly accurate and creative!",
  },
  {
    name: "Michael Lee",
    title: "Fitness Coach",
    quote:
      "I was amazed how quickly I could produce high-quality content for my clients. Highly recommend for coaches and marketers.",
  },
  {
    name: "Sofia Patel",
    title: "Marketing Consultant",
    quote:
      "The custom templates and easy export options make publishing eBooks effortless. FitBookPro saves me tons of time.",
  },
];

export default function Testimonials() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target;
          if (entry.isIntersecting) {
            target.classList.add('fade-in-up');
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-up {
          opacity: 1;
          transform: translateY(0);
          animation: fadeInUp 0.8s ease-out both;
        }

        .card {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
      `}</style>

      <section className="relative bg-gradient-to-br from-indigo-50 via-white to-purple-100 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-16">What Our Users Say</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map(({ name, title, quote }, idx) => (
              <div
                key={idx}
                ref={(el) => (cardRefs.current[idx] = el)}
                className="card bg-white/70 backdrop-blur-lg border border-white/30 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="text-indigo-600 text-3xl mb-4">“</div>
                <p className="text-gray-700 italic text-lg mb-6">"{quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-gray-900">{name}</p>
                  <p className="text-sm text-gray-500">{title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

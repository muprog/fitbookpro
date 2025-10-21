import React from 'react';
import Marquee from 'react-fast-marquee';

const logos = [
  {
    src: 'https://toyvista.com/images/logo.webp',
    alt: 'Toyvista.com Logo',
    link: 'https://toyvista.com',
  },
  {
    src: 'https://welnessworld.com/images/logo.png',
    alt: 'Welnessworld.com Logo',
    link: 'https://welnessworld.com',
  },
  {
    src: 'https://ishoez.com/images/ishoez_logo.png',
    alt: 'Ishoez.com logo',
    link: 'https://ishoez.com',
  },
  {
    src: 'https://dgpick.com/images/dgpick-logo.png',
    alt: 'Dgpick.com Logo',
    link: 'https://dgpick.com',
  },
  {
    src: 'https://electronixa.com/images/electronixa-logo.png',
    alt: 'Electronixa.com logo',
    link: 'https://electronixa.com',
  },
  
];

const LogoCarousel = () => {
  // Duplicate logos to help fill the marquee space
  const loopedLogos = [...logos, ...logos];

  return (
    <div className="w-full bg-white py-10">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Our Partners
      </h2>

      <Marquee speed={60} gradient={false} pauseOnHover={true}>
        {loopedLogos.map((logo, index) => (
          <a
            key={index}
            href={logo.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 flex items-center justify-center"
          >
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-20 min-w-[120px] object-contain transition-transform duration-300 hover:scale-105"
            />
          </a>
        ))}
      </Marquee>
    </div>
  );
};

export default LogoCarousel;

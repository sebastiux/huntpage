// src/sections/Plataformas/Plataformas.jsx
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Plataformas.scss';

gsap.registerPlugin(ScrollTrigger);

const Plataformas = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  const plataformasLeft = [
    'Billboards',
    'Muros',
    'Pantallas',
    'Kioskos',
    'Relojes digitales',
    'Ecobici',
    'Videomapping',
    'Aeropuerto',
    'Metro',
    'Centro comerciales',
    'Clubes de golf',
    'Oxxo'
  ];

  const plataformasRight = [
    'Supermercados',
    'Farmacias',
    'Camiones',
    'Parabuses / Columnas',
    'Sitios taxi',
    'Biobox',
    'Casetas Multifuncionales',
    'Casetas digitales',
    'TV',
    'RADIO',
    'Programmatic',
    'Streaming'
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
          }
        }
      );

      // Both columns fade in together
      gsap.fromTo('.plataformas__item',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          stagger: 0.03,
          scrollTrigger: {
            trigger: '.plataformas__content',
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="plataformas" id="plataformas" ref={sectionRef}>
      <div className="container">
        <div className="plataformas__header">
          <h2 className="plataformas__title" ref={titleRef}>PLATAFORMAS</h2>
        </div>

        <div className="plataformas__content">
          <div className="plataformas__column plataformas__column--left">
            <ul className="plataformas__list">
              {plataformasLeft.map((item, index) => (
                <li key={index} className="plataformas__item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="plataformas__column plataformas__column--right">
            <ul className="plataformas__list">
              {plataformasRight.map((item, index) => (
                <li key={index} className="plataformas__item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plataformas;
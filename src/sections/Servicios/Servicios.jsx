// src/sections/Servicios/Servicios.jsx
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  iconEstrategiaOptimizacion,
  iconEjecucion,
  iconCreatividadDiseno
} from '../../assets/images/icons';
import './Servicios.scss';

gsap.registerPlugin(ScrollTrigger);

const Servicios = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const servicesRef = useRef([]);

  const services = [
    {
      id: 'estrategia',
      icon: iconEstrategiaOptimizacion,
      title: 'Estrategia y Optimización'
    },
    {
      id: 'ejecucion',
      icon: iconEjecucion,
      title: 'Ejecución'
    },
    {
      id: 'creatividad',
      icon: iconCreatividadDiseno,
      title: 'Creatividad y diseño'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      gsap.fromTo('.servicios__subtitle',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: '.servicios__subtitle',
            start: 'top 80%',
          }
        }
      );

      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.2,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
          }
        }
      );

      gsap.fromTo('.servicios__line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.servicios__line',
            start: 'top 80%'
          }
        }
      );

      // Services animation
      gsap.fromTo(servicesRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="servicios" id="servicios" ref={sectionRef}>
      <div className="container">
        <div className="servicios__header">
          <p className="servicios__subtitle">
            Nos dedicamos a la distribución y optimización de<br/>
            presupuesto publicitarios de medios OOH.
          </p>
          <h2 className="servicios__title" ref={titleRef}>SERVICIOS</h2>
          <div className="servicios__line"></div>
        </div>

        <div className="servicios__grid">
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={el => servicesRef.current[index] = el}
              className="servicios__service"
            >
              <div className="servicios__icon-wrapper">
                <img 
                  src={service.icon} 
                  alt={service.title} 
                  className="servicios__icon"
                />
              </div>
              <h3 className="servicios__service-title">{service.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicios;
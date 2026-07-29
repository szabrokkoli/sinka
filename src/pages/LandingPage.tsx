import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import handImage from '../assets/hand_no_bg.png';
import handBgImage from '../assets/hand_bg.png';
import vehicleImg1 from '../assets/red_vehicle.png';
import vehicleImg2 from '../assets/blue_vehicle.png';
import vehicleImg3 from '../assets/hand_no_bg.png';

export const LandingPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="landing-container">
        <section className="hero-card">
          <div className="hero-content">
            <div className="hero-text">
              <span className="page-label">Rólunk</span>
              <h2>Megbízható Földmegmunkálás és Gépi Munkák</h2>
              <p className="hero-description">
                Vállalunk mindenféle földmunkát, tereprendezést és talajelőkészítést lakossági, ipari és mezőgazdasági partnerek számára. Modern gépparkunkkal és szakértő csapatunkkal garanciát vállalunk a pontos határidőkre és a prémium minőségű kivitelezésre.
              </p>
              <div className="hero-actions">
                <Link className="button button-primary" to="/contact">
                  Vegye fel velünk a kapcsolatot
                </Link>
                <Link className="button button-secondary" to="/vehicles">
                  Járműveink és szolgáltatásaink
                </Link>
              </div>
            </div>
          </div>
        </section>
      
        <div className="hero-image-absolute">
          <img src={handImage} alt="Illusztráció" />
        </div>
      </div>
      
      <div className="custom-shape-divider-bottom-1785348307">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>

      <div className="vehicles-section" ref={sectionRef}>
        <div className={`image-card ${isVisible ? 'animate-drive-left' : 'vehicle-left-hidden'}`}>
          <img src={vehicleImg1} alt="Jármű 1" />
        </div>
        <div className={`image-card ${isVisible ? 'animate-drive-right' : 'vehicle-right-hidden'}`}>
          <img src={vehicleImg2} alt="Jármű 2" />
        </div>
      </div>

      <section className="services-section">
        <div className="services-container">
          <h2>Szolgáltatásaink</h2>
          <div className="services-grid">
            <div className="service-card-item">
              <div className="service-icon-wrapper">
                <svg className="service-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 20h20"></path>
                  <path d="M5 20v-5h4v5"></path>
                  <path d="M3 15h8l2-5H5l-2 5z"></path>
                  <path d="M13 10l5-5 3 3-5 5"></path>
                  <path d="M18 5l3 3"></path>
                </svg>
              </div>
              <h3>Földmunka és Alapásás</h3>
              <p>Legyen szó épületek alapozásáról, közműárok kiásásáról vagy nagytömegű földmozgatásról, modern gépeinkkel és tapasztalt gépkezelőinkkel gyorsan és precízen elvégezzük a munkát a legszűkebb határidők betartásával is.</p>
            </div>

            <div className="service-card-item">
              <div className="service-icon-wrapper">
                <svg className="service-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                </svg>
              </div>
              <h3>Tereprendezés és Tükörkiemelés</h3>
              <p>Egyenetlen, elhanyagolt területek teljes körű rendezése, szintbe hozása és talajelőkészítése építkezések, parkosítások vagy ipari beruházások előtt. Bízza ránk a nehéz fizikai munkát!</p>
            </div>

            <div className="service-card-item">
              <div className="service-icon-wrapper">
                <svg className="service-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <h3>Gépi Szállítás és Anyagmozgatás</h3>
              <p>Vállaljuk ömlesztett anyagok (kavics, sóder, termőföld) szállítását, valamint a kitermelt föld elszállítását saját gépparkunkkal vagy megbízható partnereink bevonásával. A részletekért egyeztessünk előre.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="staff-wrapper">
        <div className="custom-shape-divider-top-1785352633">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M600,112.77C268.63,112.77,0,65.52,0,7.23V120H1200V7.23C1200,65.52,931.37,112.77,600,112.77Z" className="shape-fill"></path>
          </svg>
        </div>
      </section>
    </>
  );
};
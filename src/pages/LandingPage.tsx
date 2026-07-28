import { Link } from 'react-router-dom';
import blueVehicle from '../assets/blue_vehicle.png';

export const LandingPage = () => {
  return (
    <div className="landing-stack">
      <svg aria-hidden="true" className="hero-wave-defs" viewBox="0 0 1 1" focusable="false">
        <defs>
          <clipPath id="hero-wave-clip" clipPathUnits="objectBoundingBox">
            <path d="M0 0 H1 V0.9 C0.99 0.93 0.98 0.96 0.97 0.96 C0.96 0.96 0.95 0.93 0.94 0.93 C0.93 0.93 0.92 0.96 0.91 0.96 C0.9 0.96 0.89 0.93 0.88 0.93 C0.87 0.93 0.86 0.96 0.85 0.96 C0.84 0.96 0.83 0.93 0.82 0.93 C0.81 0.93 0.8 0.96 0.79 0.96 C0.78 0.96 0.77 0.93 0.76 0.93 C0.75 0.93 0.74 0.96 0.73 0.96 C0.72 0.96 0.71 0.93 0.7 0.93 C0.69 0.93 0.68 0.96 0.67 0.96 C0.66 0.96 0.65 0.93 0.64 0.93 C0.63 0.93 0.62 0.96 0.61 0.96 C0.6 0.96 0.59 0.93 0.58 0.93 C0.57 0.93 0.56 0.96 0.55 0.96 C0.54 0.96 0.53 0.93 0.52 0.93 C0.51 0.93 0.5 0.96 0.49 0.96 C0.48 0.96 0.47 0.93 0.46 0.93 C0.45 0.93 0.44 0.96 0.43 0.96 C0.42 0.96 0.41 0.93 0.4 0.93 C0.39 0.93 0.38 0.96 0.37 0.96 C0.36 0.96 0.35 0.93 0.34 0.93 C0.33 0.93 0.32 0.96 0.31 0.96 C0.3 0.96 0.29 0.93 0.28 0.93 C0.27 0.93 0.26 0.96 0.25 0.96 C0.24 0.96 0.23 0.93 0.22 0.93 C0.21 0.93 0.2 0.96 0.19 0.96 C0.18 0.96 0.17 0.93 0.16 0.93 C0.15 0.93 0.14 0.96 0.13 0.96 C0.12 0.96 0.11 0.93 0.1 0.93 C0.09 0.93 0.08 0.96 0.07 0.96 C0.06 0.96 0.05 0.93 0.04 0.93 C0.03 0.93 0.02 0.96 0.01 0.96 C0.005 0.96 0.0025 0.93 0 0.9 Z" />
          </clipPath>
        </defs>
      </svg>
      <section className="page-card hero-card">
        <div className="hero-card-layout">
          <div className="hero-copy">
            <p className="page-label">Rólunk</p>
            <h2>Megbízható Földmegmunkálás és Gépi Munkák</h2>
            <p>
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
          <img className="hero-visual" src={blueVehicle} alt="Blue vehicle" />
        </div>
      </section>
    </div>
  );
};
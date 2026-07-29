import { Link } from 'react-router-dom';
import handImage from '../assets/hand_no_bg.png';

export const LandingPage = () => {
  return (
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
  );
};
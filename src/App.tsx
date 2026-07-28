import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import logo from './assets/logo.png';
import redVehicle from './assets/red_vehicle.png';
import { ContactPage } from './pages/ContactPage';
import { LandingPage } from './pages/LandingPage';
import { ReferencesPage } from './pages/ReferencesPage';
import { ServicesPage } from './pages/ServicesPage';
import { VehiclesPage } from './pages/VehiclesPage';

function App() {
  return (
    <div>
      <header className="site-header">
        <Link to="/" className="site-header-title-link" aria-label="Go to landing page">
          <div className="site-header-title-group">
            <img src={logo} alt="Sinka logo" className="site-header-logo" />
            <h1>Sinka Földmegmunkálás</h1>
          </div>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
            Főoldal
          </NavLink>
          <NavLink to="/vehicles" className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
            Járműveink
          </NavLink>
          <NavLink to="/services" className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
            Szolgáltatásaink
          </NavLink>
          <NavLink to="/references" className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
            Referenciák
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
            Kapcsolat
          </NavLink>
        </nav>

        <img src={redVehicle} alt="Red vehicle" className="site-header-asset" />
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/references" element={<ReferencesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/vehicles" element={<VehiclesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
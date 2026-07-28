import { useEffect, useState } from 'react';
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { ContactPage } from './pages/ContactPage';
import { LandingPage } from './pages/LandingPage';
import { ReferencesPage } from './pages/ReferencesPage';

type Theme = 'light' | 'dark';

const getInitialTheme = (): Theme => {
  const savedTheme = window.localStorage.getItem('theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div>
      <header className="site-header">
          <h1>Template Company</h1>

        <nav className="site-nav" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
            Contact
          </NavLink>
          <NavLink to="/references" className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
            References
          </NavLink>
          <button
            type="button"
            className="site-theme-toggle"
            onClick={toggleTheme}
            aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </nav>
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/references" element={<ReferencesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
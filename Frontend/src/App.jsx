// Purpose: Define the application shell, theme behavior, navigation, and routes.

import { useEffect, useState } from 'react';//Import React hooks for theme state
import './App.css';//Link to the CSS file for styling the App component
import LogoWithoutText from './assets/Logowithouttext.png';//Link to the logo without text image
import { Link, Routes, Route } from 'react-router-dom';//Importing necessary components from react-router-dom for routing
import About from './pages/about.jsx';//Link to the About page component
import UploadPage from './pages/UploadPage.jsx';//Link to the Upload page component
import BookDetailsPage from './pages/BookDetailsPage.jsx';//Link to the Book Details page component
import TrendingDashboardPage from './pages/TrendingDashboardPage.jsx';//Link to the Trending Dashboard page component
import UserProfile from './pages/UserProfile.jsx';//Link to the User Profile page component
import AdminPage from './pages/AdminPage.jsx';//Link to the Admin page component
import SignupPage from './pages/SignupPage.jsx';//Link to the Signup page component
import LoginPage from './pages/LoginPage.jsx';//Link to the Login page component

function getSavedTheme() {
  if (typeof window === 'undefined') {
    return 'system';
  }

  return window.localStorage.getItem('bookvision-theme') || 'system';
}

function getSystemTheme() {
  if (typeof window === 'undefined') {
    return 'light';
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getSavedProfileImage() {
  if (typeof window === 'undefined') {
    return '';
  }

  return window.localStorage.getItem('bookvision-profile-image') || '';
}

// Navigation links displayed on the right side of the main bar.
const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Upload', to: '/upload' },
  { label: 'Trending', to: '/trending' },
  { label: 'Login', to: '/login' },
  { label: 'Signup', to: '/signup' },
  { label: 'Admin', to: '/admin' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

// Social media links displayed in the footer.
const socialLinks = [
  { label: 'X', href: 'https://x.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { label: 'GitHub', href: 'https://github.com' },
];

function Home() {
  return (
    // Main section: welcome message and call-to-action for visitors.
    <main id="home" className="hero-section">
      <p className="eyebrow">Book Recognizer System</p>
      <h1>Welcome to BookVision</h1>

      <img className="LogoWithoutText" src={LogoWithoutText} alt="BookVision logo without text" />

      <p className="hero-copy">
        Recognize books quickly, organize discoveries, and make every shelf
        easier to explore.
      </p>
      {/* Call-to-action button: guides users to the next step. */}
      <Link className="cta-button" to="/upload">
        Upload Cover
      </Link>
    </main>
  );
}

function Contact() {
  return (
    // Contact page: simple page shown when users click Contact.
    <main className="hero-section">
      <p className="eyebrow">Contact</p>
      <h1>Contact BookVision</h1>
      <p className="hero-copy">
        Reach out to learn more about the Book Recognizer system.
      </p>
    </main>
  );
}

function App() {
  const [theme, setTheme] = useState(getSavedTheme);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const [profileImage, setProfileImage] = useState(getSavedProfileImage);
  const resolvedTheme = theme === 'system' ? systemTheme : theme;

  // Watches the user's device theme when System theme is selected.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const updateSystemTheme = () => {
      setSystemTheme(mediaQuery.matches ? 'dark' : 'light');
    };

    updateSystemTheme();
    mediaQuery.addEventListener('change', updateSystemTheme);

    return () => {
      mediaQuery.removeEventListener('change', updateSystemTheme);
    };
  }, []);

  // Saves the selected theme and exposes it to CSS.
  useEffect(() => {
    window.localStorage.setItem('bookvision-theme', theme);
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.resolvedTheme = resolvedTheme;
  }, [theme, resolvedTheme]);

  // Saves the uploaded profile image so it can appear in the nav after refresh.
  useEffect(() => {
    try {
      if (profileImage) {
        window.localStorage.setItem('bookvision-profile-image', profileImage);
        return;
      }

      window.localStorage.removeItem('bookvision-profile-image');
    } catch {
      // If browser storage is full, the current nav preview still works.
    }
  }, [profileImage]);

  return (
    <div className="app-shell" data-theme={theme} data-resolved-theme={resolvedTheme}>
      {/* Main bar: horizontal top section across the page. */}
      <header className="main-bar">
        {/* Logo: placed on the left side of the main bar. */}
        <Link className="logo" to="/" aria-label="BookVision home">
          <img className="logo-image" src={LogoWithoutText} alt="BookVision logo without text" />
          <h1 className="logo-text">BookVision</h1>
        </Link>

        {/* Navigation: links placed on the right side of the main bar. */}
        <nav className="navigation" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.label} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          {/* Profile navigation: shows the user's image above the theme selector. */}
          <Link className="profile-nav-link" to="/profile">
            <span className="profile-nav-avatar" aria-hidden="true">
              {profileImage ? (
                <img src={profileImage} alt="" />
              ) : (
                <span>P</span>
              )}
            </span>
            <span>Profile</span>
          </Link>

          {/* Theme selector: lets the user choose Light, Dark, or System mode. */}
          <label className="theme-switcher">
            <span>Theme</span>
            <select value={theme} onChange={(event) => setTheme(event.target.value)}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </label>
        </div>
      </header>

      {/* Routing setup: defines which page appears for each URL. */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/book-details" element={<BookDetailsPage />} />
        <Route path="/trending" element={<TrendingDashboardPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route
          path="/profile"
          element={
            <UserProfile
              theme={theme}
              onThemeChange={setTheme}
              profileImage={profileImage}
              onProfileImageChange={setProfileImage}
            />
          }
        />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Footer: contains copyright information and social media links. */}
      <footer className="site-footer">
        {/* Copyright year updates automatically. */}
        <p>&copy; {new Date().getFullYear()} BookVision. All rights reserved.</p>

        {/* Social media links open in a new browser tab. */}
        <div className="social-links" aria-label="Social media links">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}

export default App;

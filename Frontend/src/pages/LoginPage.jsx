// Purpose: Present the current UI-only sign-in form and validation feedback.

import { useState } from 'react';
import { Link } from 'react-router-dom';

/* This is the Login page.
   It allows an existing user to sign in using email and password, optionally
   remember the session, and move to signup if they do not have an account. */

const allowedEmailDomains = [
  'gmail.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'yahoo.com',
  'icloud.com',
  'proton.me',
  'mail.com',
  'aol.com',
  'msn.com',
];

const allowedTopLevelDomains = ['com', 'net', 'org', 'edu', 'gov', 'co', 'io', 'me'];

function LoginPage() {
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  // Updates email, password, and remember-me checkbox values.
  function handleInputChange(event) {
    const { name, value, type, checked } = event.target;

    setLoginData((currentLoginData) => ({
      ...currentLoginData,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setMessage('');
    setMessageType('');
  }

  // Validates the login form before submitting.
  function validateLoginForm() {
    const email = loginData.email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailDomain = email.split('@')[1] || '';
    const topLevelDomain = emailDomain.split('.').pop();

    if (!emailPattern.test(email)) {
      return 'Please enter a valid email address.';
    }

    if (!allowedTopLevelDomains.includes(topLevelDomain)) {
      return 'Email must end with a valid domain like .com, .net, .org, .edu, or .me.';
    }

    if (!allowedEmailDomains.includes(emailDomain)) {
      return 'Please use a supported email provider like Gmail, Outlook, Yahoo, iCloud, or Proton.';
    }

    if (loginData.password.length < 8) {
      return 'Password must be at least 8 characters.';
    }

    return '';
  }

  // Handles the login form submission.
  function handleLoginSubmit(event) {
    event.preventDefault();

    const validationError = validateLoginForm();

    if (validationError) {
      setMessage(validationError);
      setMessageType('error');
      return;
    }

    setMessage('Login successful. Welcome back to BookVision.');
    setMessageType('success');
  }

  return (
    <main className="login-page">
      {/* Page heading: introduces login for existing users. */}
      <section className="login-header">
        <p className="eyebrow">Welcome Back</p>
        <h1>Login to BookVision</h1>
        <p>Access your profile, upload book covers, and continue exploring results.</p>
      </section>

      <section className="login-layout">
        {/* Login form: collects existing user credentials. */}
        <form className="login-panel" onSubmit={handleLoginSubmit}>
          <div className="panel-heading">
            <h2>Account Login</h2>
            <p>Enter your email and password to continue.</p>
          </div>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={loginData.email}
              onChange={handleInputChange}
              placeholder="you@gmail.com"
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={loginData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
            />
          </label>

          {/* Remember me: keeps the user signed in on this device. */}
          <label className="terms-row">
            <input
              name="rememberMe"
              type="checkbox"
              checked={loginData.rememberMe}
              onChange={handleInputChange}
            />
            <span>Remember me on this device</span>
          </label>

          <button className="cta-button" type="submit">
            Login
          </button>

          {message && <p className={`signup-message ${messageType}`}>{message}</p>}
        </form>

        {/* Login helper panel: sends new users to signup. */}
        <aside className="login-helper">
          <h2>New to BookVision?</h2>
          <p>Create an account to save search history, manage your profile, and upload book covers.</p>
          <Link className="details-link" to="/signup">
            Create Account
          </Link>
        </aside>
      </section>
    </main>
  );
}

export default LoginPage;

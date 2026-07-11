// Purpose: Present the current UI-only account-registration form.

import { useState } from 'react';
import { Link } from 'react-router-dom';

/* This is the Signup page.
   It allows a new user to create an account by entering name, email, password,
   account type, and language preference. */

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

function SignupPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    accountType: 'Reader',
    language: 'English',
    acceptTerms: false,
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  // Updates text fields, select fields, and the terms checkbox.
  function handleInputChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setMessage('');
    setMessageType('');
  }

  // Validates the signup form before creating the account.
  function validateForm() {
    const email = formData.email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailDomain = email.split('@')[1] || '';
    const topLevelDomain = emailDomain.split('.').pop();

    if (formData.fullName.trim().length < 2) {
      return 'Please enter your full name.';
    }

    if (!emailPattern.test(email)) {
      return 'Please enter a valid email address.';
    }

    if (!allowedTopLevelDomains.includes(topLevelDomain)) {
      return 'Email must end with a valid domain like .com, .net, .org, .edu, or .me.';
    }

    if (!allowedEmailDomains.includes(emailDomain)) {
      return 'Please use a supported email provider like Gmail, Outlook, Yahoo, iCloud, or Proton.';
    }

    if (formData.password.length < 8) {
      return 'Password must be at least 8 characters.';
    }

    if (formData.password !== formData.confirmPassword) {
      return 'Password and confirmation do not match.';
    }

    if (!formData.acceptTerms) {
      return 'Please accept the terms before creating an account.';
    }

    return '';
  }

  // Handles the signup form submission.
  function handleSignupSubmit(event) {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setMessage(validationError);
      setMessageType('error');
      return;
    }

    setMessage('Account created successfully. You can now start using BookVision.');
    setMessageType('success');
    setFormData({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      accountType: 'Reader',
      language: 'English',
      acceptTerms: false,
    });
  }

  return (
    <main className="signup-page">
      {/* Page heading: introduces the signup form to new users. */}
      <section className="signup-header">
        <p className="eyebrow">Create Account</p>
        <h1>Join BookVision</h1>
        <p>Create your account to upload book covers, save searches, and manage results.</p>
      </section>

      <section className="signup-layout">
        {/* Signup form: collects the user account information. */}
        <form className="signup-panel" onSubmit={handleSignupSubmit}>
          <div className="panel-heading">
            <h2>Signup Details</h2>
            <p>Enter your information to create a new account.</p>
          </div>

          <label>
            Full Name
            <input
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="you@example.com"
            />
          </label>

          <div className="signup-field-grid">
            <label>
              Password
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="At least 8 characters"
              />
            </label>

            <label>
              Confirm Password
              <input
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Repeat password"
              />
            </label>
          </div>

          <div className="signup-field-grid">
            <label>
              Account Type
              <select
                name="accountType"
                value={formData.accountType}
                onChange={handleInputChange}
              >
                <option>Reader</option>
                <option>Librarian</option>
                <option>Researcher</option>
              </select>
            </label>

            <label>
              Language
              <select
                name="language"
                value={formData.language}
                onChange={handleInputChange}
              >
                <option>English</option>
                <option>Arabic</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </label>
          </div>

          {/* Terms checkbox: confirms the user accepts account rules. */}
          <label className="terms-row">
            <input
              name="acceptTerms"
              type="checkbox"
              checked={formData.acceptTerms}
              onChange={handleInputChange}
            />
            <span>I agree to create a BookVision account.</span>
          </label>

          <button className="cta-button" type="submit">
            Create Account
          </button>

          {message && <p className={`signup-message ${messageType}`}>{message}</p>}
        </form>

        {/* Signup benefits: summarizes what the account gives the user. */}
        <aside className="signup-benefits">
          <h2>With your account you can</h2>
          <ul>
            <li>Upload book covers for recognition.</li>
            <li>View detected book details and stores.</li>
            <li>Save search history in your profile.</li>
            <li>Explore trending searched books.</li>
          </ul>
          <p>
            Already have an account? <Link to="/profile">Go to profile</Link>
          </p>
        </aside>
      </section>
    </main>
  );
}

export default SignupPage;

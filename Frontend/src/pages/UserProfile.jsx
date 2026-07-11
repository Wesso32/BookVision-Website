// Purpose: Present editable profile preferences and simulated account actions.

import { useRef, useState } from 'react';

/* This is the User Profile page.
   The user can manage account settings such as name, email, language, theme,
   search history, and reset password. */

const initialSearchHistory = [
  { id: 1, query: 'Atomic Habits', date: '2026-07-04' },
  { id: 2, query: 'Clean Code', date: '2026-07-03' },
  { id: 3, query: 'The Alchemist', date: '2026-07-01' },
];

function UserProfile({
  theme = 'system',
  onThemeChange = () => {},
  profileImage = '',
  onProfileImageChange = () => {},
}) {
  const profileImageInputRef = useRef(null);
  const [profile, setProfile] = useState({
    name: 'BookVision User',
    email: 'user@example.com',
    language: 'English',
  });
  const [profileImageError, setProfileImageError] = useState('');
  const [searchHistory, setSearchHistory] = useState(initialSearchHistory);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [profileMessage, setProfileMessage] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');

  // Reads the selected image and sends it to App so the nav bar can display it.
  function handleProfileImageChange(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      setProfileImageError('Please choose an image file.');
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setProfileImageError('Could not read this image. Please choose another file.');
        return;
      }

      onProfileImageChange(reader.result);
      setProfileImageError('');
      setProfileMessage('');
    };

    reader.onerror = () => {
      setProfileImageError('Could not read this image. Please choose another file.');
    };

    reader.readAsDataURL(file);
  }

  // Removes the current profile image from the profile page and nav bar.
  function handleRemoveProfileImage() {
    onProfileImageChange('');
    setProfileImageError('');

    if (profileImageInputRef.current) {
      profileImageInputRef.current.value = '';
    }
  }

  // Updates name, email, language, and theme fields.
  function handleProfileChange(event) {
    const { name, value } = event.target;

    if (name === 'theme') {
      onThemeChange(value);
      setProfileMessage('');
      return;
    }

    setProfile((currentProfile) => ({
      ...currentProfile,
      [name]: value,
    }));
    setProfileMessage('');
  }

  // Saves the profile settings entered by the user.
  function handleProfileSubmit(event) {
    event.preventDefault();
    setProfileMessage('Profile settings saved successfully.');
  }

  // Updates reset password fields.
  function handlePasswordChange(event) {
    const { name, value } = event.target;

    setPasswordForm((currentPasswordForm) => ({
      ...currentPasswordForm,
      [name]: value,
    }));
    setPasswordMessage('');
  }

  // Checks the password fields and shows a reset password message.
  function handlePasswordSubmit(event) {
    event.preventDefault();

    if (passwordForm.newPassword.length < 8) {
      setPasswordMessage('New password must be at least 8 characters.');
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordMessage('New password and confirmation do not match.');
      return;
    }

    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setPasswordMessage('Password reset request submitted.');
  }

  // Removes one item from the search history list.
  function handleDeleteHistoryItem(historyId) {
    setSearchHistory((currentHistory) =>
      currentHistory.filter((historyItem) => historyItem.id !== historyId),
    );
  }

  // Clears all search history items.
  function handleClearHistory() {
    setSearchHistory([]);
  }

  return (
    <main className="profile-page">
      {/* Page title: explains that this page manages user account settings. */}
      <section className="profile-header">
        <p className="eyebrow">User Settings</p>
        <h1>Manage Profile</h1>
        <p>Update your account information, preferences, search history, and password.</p>
      </section>

      <section className="profile-layout">
        {/* Account settings: name, email, language, and theme. */}
        <form className="settings-panel" onSubmit={handleProfileSubmit}>
          <div className="panel-heading">
            <h2>Account Settings</h2>
            <p>Manage your basic profile information.</p>
          </div>

          {/* Profile image: lets the user upload and preview a personal image. */}
          <div className="profile-image-control">
            <div className="profile-avatar">
              {profileImage ? (
                <img src={profileImage} alt="User profile preview" />
              ) : (
                <span>{profile.name.charAt(0).toUpperCase()}</span>
              )}
            </div>

            <div className="profile-image-actions">
              <label className="image-upload-button" htmlFor="profile-image">
                Upload Image
                <input
                  ref={profileImageInputRef}
                  id="profile-image"
                  type="file"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleProfileImageChange}
                />
              </label>

              {profileImage && (
                <button
                  className="secondary-button"
                  type="button"
                  onClick={handleRemoveProfileImage}
                >
                  Remove Image
                </button>
              )}
            </div>
          </div>

          {profileImageError && <p className="upload-error">{profileImageError}</p>}

          <label>
            Name
            <input
              name="name"
              type="text"
              value={profile.name}
              onChange={handleProfileChange}
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={profile.email}
              onChange={handleProfileChange}
            />
          </label>

          <label>
            Language
            <select
              name="language"
              value={profile.language}
              onChange={handleProfileChange}
            >
              <option>English</option>
              <option>Arabic</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </label>

          <label>
            Theme
            <select name="theme" value={theme} onChange={handleProfileChange}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </label>

          <button className="cta-button" type="submit">
            Save Settings
          </button>

          {profileMessage && <p className="settings-message">{profileMessage}</p>}
        </form>

        {/* Search history: list of books the user searched for. */}
        <section className="settings-panel">
          <div className="panel-heading history-heading">
            <div>
              <h2>Search History</h2>
              <p>Review or remove previous book searches.</p>
            </div>

            {searchHistory.length > 0 && (
              <button className="text-button" type="button" onClick={handleClearHistory}>
                Clear All
              </button>
            )}
          </div>

          {searchHistory.length === 0 && (
            <p className="empty-result">No search history yet.</p>
          )}

          {searchHistory.length > 0 && (
            <ul className="history-list">
              {searchHistory.map((historyItem) => (
                <li key={historyItem.id}>
                  <div>
                    <strong>{historyItem.query}</strong>
                    <span>{historyItem.date}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteHistoryItem(historyItem.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>

      {/* Reset password: allows the user to request a password change. */}
      <form className="settings-panel password-panel" onSubmit={handlePasswordSubmit}>
        <div className="panel-heading">
          <h2>Reset Password</h2>
          <p>Enter your current password and choose a new secure password.</p>
        </div>

        <div className="password-grid">
          <label>
            Current Password
            <input
              name="currentPassword"
              type="password"
              value={passwordForm.currentPassword}
              onChange={handlePasswordChange}
            />
          </label>

          <label>
            New Password
            <input
              name="newPassword"
              type="password"
              value={passwordForm.newPassword}
              onChange={handlePasswordChange}
            />
          </label>

          <label>
            Confirm New Password
            <input
              name="confirmPassword"
              type="password"
              value={passwordForm.confirmPassword}
              onChange={handlePasswordChange}
            />
          </label>
        </div>

        <button className="cta-button" type="submit">
          Reset Password
        </button>

        {passwordMessage && <p className="settings-message">{passwordMessage}</p>}
      </form>
    </main>
  );
}

export default UserProfile;

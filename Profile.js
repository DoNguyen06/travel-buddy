import React, { useState } from 'react';
import '../styles/Profile.css';

const Profile = () => {
  const [user, setUser] = useState({
    name: 'Alex Thompson',
    email: 'alex.thompson@email.com',
    location: 'New York, NY',
    joinDate: '2024-01-15',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  });

  const [preferences, setPreferences] = useState({
    budget: 'medium',
    travelStyle: 'explorer',
    interests: ['coffee', 'food', 'culture', 'nightlife'],
    dietary: 'none'
  });

  const [activeTab, setActiveTab] = useState('profile');

  const visitedPlaces = [
    { id: 1, name: "Blue Bottle Coffee Roastery", rating: 5, date: "2024-08-05" },
    { id: 2, name: "Mama Chen's Kitchen", rating: 5, date: "2024-08-04" },
    { id: 3, name: "The Book Nook Café", rating: 4, date: "2024-08-03" },
    { id: 4, name: "Giuseppe's Secret Garden", rating: 5, date: "2024-08-02" }
  ];

  const savedPlaces = [
    { id: 5, name: "Hidden Speakeasy Bar", type: "Bar", priceRange: "$12-20" },
    { id: 6, name: "Local Art Gallery", type: "Culture", priceRange: "Free" },
    { id: 7, name: "Street Food Market", type: "Food", priceRange: "$3-10" }
  ];

  const handlePreferenceChange = (key, value) => {
    setPreferences({ ...preferences, [key]: value });
  };

  const toggleInterest = (interest) => {
    const newInterests = preferences.interests.includes(interest)
      ? preferences.interests.filter(i => i !== interest)
      : [...preferences.interests, interest];
    
    setPreferences({ ...preferences, interests: newInterests });
  };

  const interests = [
    { id: 'coffee', name: 'Coffee Shops', icon: '☕' },
    { id: 'food', name: 'Restaurants', icon: '🍽️' },
    { id: 'bars', name: 'Bars & Nightlife', icon: '🍸' },
    { id: 'culture', name: 'Art & Culture', icon: '🎭' },
    { id: 'nature', name: 'Nature & Parks', icon: '🌳' },
    { id: 'shopping', name: 'Shopping', icon: '🛍️' },
    { id: 'history', name: 'History', icon: '🏛️' },
    { id: 'music', name: 'Music & Shows', icon: '🎵' }
  ];

  return (
    <div className="profile">
      <div className="profile-header">
        <div className="profile-info">
          <img src={user.avatar} alt={user.name} className="profile-avatar" />
          <div className="profile-details">
            <h1>{user.name}</h1>
            <p className="profile-location">📍 {user.location}</p>
            <p className="profile-join-date">Member since {new Date(user.joinDate).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="profile-stats">
          <div className="stat-item">
            <h3>{visitedPlaces.length}</h3>
            <p>Places Visited</p>
          </div>
          <div className="stat-item">
            <h3>{savedPlaces.length}</h3>
            <p>Places Saved</p>
          </div>
          <div className="stat-item">
            <h3>4.7</h3>
            <p>Avg Rating Given</p>
          </div>
        </div>
      </div>

      <div className="profile-tabs">
        <button
          className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
        <button
          className={`tab ${activeTab === 'places' ? 'active' : ''}`}
          onClick={() => setActiveTab('places')}
        >
          My Places
        </button>
        <button
          className={`tab ${activeTab === 'preferences' ? 'active' : ''}`}
          onClick={() => setActiveTab('preferences')}
        >
          Preferences
        </button>
      </div>

      <div className="profile-content">
        {activeTab === 'profile' && (
          <div className="profile-tab">
            <div className="profile-section">
              <h3>Personal Information</h3>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={user.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={user.location}
                  onChange={(e) => setUser({ ...user, location: e.target.value })}
                />
              </div>
            </div>

            <div className="profile-section">
              <h3>Travel Summary</h3>
              <div className="travel-summary">
                <div className="summary-card">
                  <div className="summary-icon">🗺️</div>
                  <div>
                    <h4>Favorite Discovery</h4>
                    <p>Hidden coffee shops in local neighborhoods</p>
                  </div>
                </div>
                <div className="summary-card">
                  <div className="summary-icon">💰</div>
                  <div>
                    <h4>Average Budget</h4>
                    <p>$50-100 per day</p>
                  </div>
                </div>
                <div className="summary-card">
                  <div className="summary-icon">⭐</div>
                  <div>
                    <h4>Reviews Given</h4>
                    <p>12 reviews • 4.7 avg rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'places' && (
          <div className="places-tab">
            <div className="places-section">
              <h3>Recently Visited</h3>
              <div className="places-list">
                {visitedPlaces.map(place => (
                  <div key={place.id} className="place-item">
                    <div className="place-info">
                      <h4>{place.name}</h4>
                      <p>Visited on {place.date}</p>
                    </div>
                    <div className="place-rating">
                      <span className="stars">{'⭐'.repeat(place.rating)}</span>
                      <span className="rating-text">{place.rating}/5</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="places-section">
              <h3>Saved for Later</h3>
              <div className="places-list">
                {savedPlaces.map(place => (
                  <div key={place.id} className="place-item">
                    <div className="place-info">
                      <h4>{place.name}</h4>
                      <p>{place.type} • {place.priceRange}</p>
                    </div>
                    <button className="remove-saved">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'preferences' && (
          <div className="preferences-tab">
            <div className="preferences-section">
              <h3>Travel Preferences</h3>
              
              <div className="preference-group">
                <label>Budget Range</label>
                <select
                  value={preferences.budget}
                  onChange={(e) => handlePreferenceChange('budget', e.target.value)}
                >
                  <option value="low">Budget-friendly ($20-50/day)</option>
                  <option value="medium">Moderate ($50-100/day)</option>
                  <option value="high">Premium ($100+/day)</option>
                </select>
              </div>

              <div className="preference-group">
                <label>Travel Style</label>
                <select
                  value={preferences.travelStyle}
                  onChange={(e) => handlePreferenceChange('travelStyle', e.target.value)}
                >
                  <option value="explorer">Explorer - Love discovering hidden gems</option>
                  <option value="relaxed">Relaxed - Prefer well-known spots</option>
                  <option value="adventure">Adventure - Always seeking new experiences</option>
                  <option value="cultural">Cultural - Focus on art, history, and local culture</option>
                </select>
              </div>

              <div className="preference-group">
                <label>Dietary Restrictions</label>
                <select
                  value={preferences.dietary}
                  onChange={(e) => handlePreferenceChange('dietary', e.target.value)}
                >
                  <option value="none">No restrictions</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="gluten-free">Gluten-free</option>
                  <option value="halal">Halal</option>
                  <option value="kosher">Kosher</option>
                </select>
              </div>
            </div>

            <div className="preferences-section">
              <h3>Interests</h3>
              <p>Select your interests to get personalized recommendations</p>
              <div className="interests-grid">
                {interests.map(interest => (
                  <button
                    key={interest.id}
                    className={`interest-btn ${preferences.interests.includes(interest.id) ? 'active' : ''}`}
                    onClick={() => toggleInterest(interest.id)}
                  >
                    <span className="interest-icon">{interest.icon}</span>
                    {interest.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="preferences-actions">
              <button className="btn btn-primary">Save Preferences</button>
              <button className="btn btn-secondary">Reset to Default</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;

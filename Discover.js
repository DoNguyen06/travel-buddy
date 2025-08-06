import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import '../styles/Discover.css';

// Fix for default markers in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Discover = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [mapCenter, setMapCenter] = useState([40.7128, -74.0060]); // New York as default

  // Sample data for hidden gems
  const hiddenGems = [
    {
      id: 1,
      name: "Blue Bottle Coffee Roastery",
      category: "coffee",
      type: "Coffee Shop",
      position: [40.7589, -73.9851],
      rating: 4.6,
      priceRange: "$3-8",
      description: "Hidden roastery with the best single-origin beans in the city. Local favorite since 2002.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&h=200&fit=crop",
      localTip: "Try their Ethiopian pour-over - it's not on the menu but they'll make it if you ask!"
    },
    {
      id: 2,
      name: "Mama Chen's Kitchen",
      category: "restaurant",
      type: "Restaurant",
      position: [40.7505, -73.9934],
      rating: 4.8,
      priceRange: "$8-15",
      description: "Authentic family-run Chinese restaurant tucked away in a basement. No English menu, just point and smile!",
      image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=300&h=200&fit=crop",
      localTip: "Order the dumplings - they're made fresh every morning by Mama Chen herself."
    },
    {
      id: 3,
      name: "The Book Nook Café",
      category: "coffee",
      type: "Bookstore Café",
      position: [40.7614, -73.9776],
      rating: 4.5,
      priceRange: "$4-10",
      description: "Cozy bookstore café where you can read for hours. Free WiFi and the best carrot cake in town.",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
      localTip: "Upstairs has the best reading nooks with natural light."
    },
    {
      id: 4,
      name: "Giuseppe's Secret Garden",
      category: "restaurant",
      type: "Italian Restaurant",
      position: [40.7282, -74.0776],
      rating: 4.7,
      priceRange: "$12-25",
      description: "Hidden Italian garden restaurant behind an unmarked door. Feels like dining in someone's backyard in Tuscany.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop",
      localTip: "Ask for the off-menu pasta special - changes daily based on what's fresh."
    },
    {
      id: 5,
      name: "Rooftop Garden Café",
      category: "coffee",
      type: "Rooftop Café",
      position: [40.7331, -73.9973],
      rating: 4.4,
      priceRange: "$5-12",
      description: "Secret rooftop café with amazing city views. Access through the vintage clothing store downstairs.",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=300&h=200&fit=crop",
      localTip: "Best time to visit is during golden hour for Instagram-worthy shots."
    }
  ];

  const categories = [
    { id: 'all', name: 'All Places', icon: '🗺️' },
    { id: 'coffee', name: 'Coffee Shops', icon: '☕' },
    { id: 'restaurant', name: 'Restaurants', icon: '🍽️' },
    { id: 'bar', name: 'Bars', icon: '🍸' },
    { id: 'culture', name: 'Culture', icon: '🎭' }
  ];

  const filteredGems = selectedCategory === 'all' 
    ? hiddenGems 
    : hiddenGems.filter(gem => gem.category === selectedCategory);

  useEffect(() => {
    // Try to get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMapCenter([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.log('Location access denied, using default location');
        }
      );
    }
  }, []);

  return (
    <div className="discover">
      <div className="discover-header">
        <h1>Discover Hidden Gems</h1>
        <p>Find authentic local experiences beyond the tourist trail</p>
      </div>

      <div className="discover-content">
        {/* Sidebar */}
        <aside className="discover-sidebar">
          <div className="categories">
            <h3>Categories</h3>
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          <div className="places-list">
            <h3>Places ({filteredGems.length})</h3>
            {filteredGems.map(place => (
              <div
                key={place.id}
                className={`place-card ${selectedPlace?.id === place.id ? 'selected' : ''}`}
                onClick={() => setSelectedPlace(place)}
              >
                <img src={place.image} alt={place.name} />
                <div className="place-info">
                  <h4>{place.name}</h4>
                  <p className="place-type">{place.type}</p>
                  <div className="place-meta">
                    <span className="rating">⭐ {place.rating}</span>
                    <span className="price">{place.priceRange}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Map */}
        <div className="map-container">
          <MapContainer
            center={mapCenter}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredGems.map(place => (
              <Marker
                key={place.id}
                position={place.position}
                eventHandlers={{
                  click: () => setSelectedPlace(place)
                }}
              >
                <Popup>
                  <div className="popup-content">
                    <h4>{place.name}</h4>
                    <p>{place.type}</p>
                    <div className="popup-meta">
                      <span>⭐ {place.rating}</span>
                      <span>{place.priceRange}</span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Place Details Modal */}
      {selectedPlace && (
        <div className="place-modal">
          <div className="modal-content">
            <button 
              className="close-modal" 
              onClick={() => setSelectedPlace(null)}
            >
              ×
            </button>
            <img src={selectedPlace.image} alt={selectedPlace.name} />
            <div className="modal-info">
              <h2>{selectedPlace.name}</h2>
              <p className="place-type">{selectedPlace.type}</p>
              <div className="place-stats">
                <span className="rating">⭐ {selectedPlace.rating}</span>
                <span className="price">{selectedPlace.priceRange}</span>
              </div>
              <p className="description">{selectedPlace.description}</p>
              <div className="local-tip">
                <h4>💡 Local Tip</h4>
                <p>{selectedPlace.localTip}</p>
              </div>
              <button className="btn btn-primary">Add to Trip Plan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Discover;

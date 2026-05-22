// App.js
import { useState } from "react";

function App() {
  const [location, setLocation] = useState({
    lat: null,
    lng: null,
    error: "",
  });

  const getLocation = () => {
    // Check browser support
    if (!navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        error: "Geolocation is not supported",
      }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          error: "",
        });
      },
      (error) => {
        setLocation((prev) => ({
          ...prev,
          error: error.message,
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  };

  return (
    <div style={{ padding: 20 }}>
      <button onClick={getLocation}>Get GPS Location</button>

      <h3>Latitude: {location.lat}</h3>
      <h3>Longitude: {location.lng}</h3>

      {location.error && <p>{location.error}</p>}
    </div>
  );
}

export default App;

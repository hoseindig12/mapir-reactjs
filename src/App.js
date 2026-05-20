import Mapir from "mapir-react-component";
import mapboxGl from "mapbox-gl";
import { useEffect, useRef } from "react";
import "mapbox-gl/dist/mapbox-gl.css";

const Map = Mapir.setToken({
  transformRequest: (url) => {
    const API_KEY = process.env.REACT_APP_X_API_KEY;
    return {
      url: url,
      headers: {
        "x-api-key": API_KEY,
        "Mapir-SDK": "reactjs",
      },
    };
  },
});

const App = () => {
  const API_KEY = process.env.REACT_APP_X_API_KEY;
  const rtlPluginLoaded = useRef(false);

  useEffect(() => {
    // Only load if not already loaded or loading
    if (!rtlPluginLoaded.current) {
      const status = mapboxGl.getRTLTextPluginStatus();

      // Only load if status is "unavailable"
      if (status === "loaded") {
        rtlPluginLoaded.current = true;
      } else if (status === "unavailable") {
        mapboxGl.setRTLTextPlugin(
          "/mapbox-gl-rtl-text.js",
          (err) => {
            if (err) {
              console.error("Failed to load RTL plugin:", err);
            } else {
              console.log("RTL plugin loaded successfully");
              rtlPluginLoaded.current = true;
            }
          },
          true
        );
      }
    }
  }, []);

  return (
    <div className="App">
      <Mapir
        center={[51.42047, 35.729054]}
        Map={Map}
        apiKey={API_KEY}
        userLocation
      />
    </div>
  );
};

export default App;

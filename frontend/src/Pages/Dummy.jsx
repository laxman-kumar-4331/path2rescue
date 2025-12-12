import React from "react";
import { GoogleMap, LoadScript, Marker, Polyline } from "@react-google-maps/api";

export const Dummy = () => {
  const mapContainerStyle = {
    width: "100%",
    height: "500px",
  };

  const center = { lat: 17.4399, lng: 78.4983 };

  const ambulances = [
    {
      id: 1,
      name: "Ambulance 01",
      location: { lat: 17.4399, lng: 78.4983 },
      route: [
        { lat: 17.4399, lng: 78.4983 },
        { lat: 17.442, lng: 78.502 },
        { lat: 17.445, lng: 78.505 },
      ],
    },
    {
      id: 2,
      name: "Ambulance 02",
      location: { lat: 17.435, lng: 78.490 },
      route: [
        { lat: 17.435, lng: 78.490 },
        { lat: 17.437, lng: 78.493 },
        { lat: 17.440, lng: 78.497 },
      ],
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 shadow-lg overflow-hidden">
      <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
        <GoogleMap mapContainerStyle={mapContainerStyle} zoom={14} center={center}>
          {ambulances.map((amb) => (
            <React.Fragment key={amb.id}>
              <Marker position={amb.location} label={amb.name} />
              <Polyline
                path={amb.route}
                options={{ strokeColor: "#FF0000", strokeOpacity: 0.8, strokeWeight: 4 }}
              />
            </React.Fragment>
          ))}
        </GoogleMap>
      </LoadScript>
    </div>
  );
}

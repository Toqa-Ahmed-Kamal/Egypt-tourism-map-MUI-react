
import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";

function RecenterMap({ center, zoom }) {
  const map = useMap();
  React.useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function MapPanel({ places, selectedPlace, onSelectPlace }) {
  const center = [selectedPlace.lat, selectedPlace.lng];
  const zoom = 6;

  return (
    <Paper
      sx={{
        p: 2,
        borderRadius: 4,
        bgcolor: "background.paper",
        
      }}
    >
   

      <Box
        sx={{
          height: { xs: 260, md: "45vh" },
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <MapContainer
          center={center}
          zoom={zoom}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <RecenterMap center={center} zoom={zoom} />
          {places.map((place) => (
            <CircleMarker
              key={place.id}
              center={[place.lat, place.lng]}
              radius={selectedPlace.id === place.id ? 10 : 7}
              pathOptions={{
                color: selectedPlace.id === place.id ? "#1976d2" : "#ff7043",
                fillColor:
                  selectedPlace.id === place.id ? "#1976d2" : "#ff7043",
                fillOpacity: 0.9,
              }}
              eventHandlers={{
                click: () => onSelectPlace(place.id),
              }}
            >
              <Popup>
                <strong>{place.name}</strong>
                <br />
                {place.city} • {place.type}
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </Box>
    </Paper>
  );
}

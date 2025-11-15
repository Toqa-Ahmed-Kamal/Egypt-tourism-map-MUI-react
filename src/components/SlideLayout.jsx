import React from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

export default function SlideLayout({
  places,
  selectedPlace,
  selectedPlaceId,
  onSelectPlace,
  searchTerm,
  onSearchChange,
  category,
  onCategoryChange,
}) {
  const handleNext = () => {
    if (places.length === 0) return;
    const index = places.findIndex((p) => p.id === selectedPlaceId);
    const nextPlace = places[(index + 1) % places.length];
    onSelectPlace(nextPlace.id);
  };

  const handlePrimaryClick = () => {
    if (places.length > 0) onSelectPlace(places[0].id);
  };

  const handleSecondaryClick = () => {
    const best = [...places].sort((a, b) => b.rating - a.rating)[0];
    if (best) onSelectPlace(best.id);
  };

  return (
    <Box>


      <Box sx={{ mt: 3 }}>
    
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 3 }}>
          <Button variant="contained" onClick={handlePrimaryClick}>
            First place
          </Button>
          <Button variant="outlined" onClick={handleSecondaryClick}>
            Top rated place
          </Button>
          <Button variant="contained" disabled>
            Disabled
          </Button>
          <Button variant="text" onClick={handleNext}>
            Next place
          </Button>
        </Box>

     
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5">{selectedPlace.name}</Typography>
          <Typography variant="body1">
            {selectedPlace.city} • {selectedPlace.type}
          </Typography>
          <Typography variant="caption">
            Rating {selectedPlace.rating} – {selectedPlace.description}
          </Typography>
        </Box>

      

      
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <TextField
            label="Search by name or city"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            size="small"
          />
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel id="place-select-label">Select place</InputLabel>
            <Select
              labelId="place-select-label"
              label="Select place"
              value={selectedPlaceId}
              onChange={(e) => onSelectPlace(Number(e.target.value))}
            >
              {places.map((place) => (
                <MenuItem key={place.id} value={place.id}>
                  {place.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>
    </Box>
  );
}

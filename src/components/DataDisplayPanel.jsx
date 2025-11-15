import React from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Tabs,
  Tab,
} from "@mui/material";

export default function DataDisplayPanel({
  places,
  selectedPlaceId,
  selectedPlace,
  onSelectPlace,
  category,
  onCategoryChange,
}) {
  const count = places.length;
  const types = Array.from(new Set(places.map((p) => p.type))).join(", ");

  const current =
    selectedPlace || (places.length > 0 ? places[0] : null);

  return (
    <Paper
      sx={{
        p: 2.5,
        borderRadius: 4,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
      }}
    >
     
  

      <Tabs
        value={category}
        onChange={(_, v) => onCategoryChange(v)}
        textColor="primary"
        indicatorColor="primary"
        sx={{ mb: 2 }}
      >
        <Tab label="All" />
        <Tab label="Historical" />
        <Tab label="Beach" />
        <Tab label="Market" />
      </Tabs>

      <Typography variant="h6" sx={{ mt: 1 }}>
        Data Display
      </Typography>

      {current && (
        <>
          <Typography variant="body2">
            Cards, tables and chips showing {count} tourist places in Egypt.
          </Typography>
          <Typography variant="body2">
            Currently selected: <strong>{current.name}</strong> in{" "}
            {current.city}, a {current.type.toLowerCase()} destination with a
            rating of {current.rating}.
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            The list includes destinations of type: {types}. Click any chip or
            row in the table to change the selected place and update the map and
            text.
          </Typography>
        </>
      )}

      {!current && (
        <Typography variant="body2" sx={{ mb: 2 }}>
          No places match the current filters.
        </Typography>
      )}

      <Box sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}>
        {places.slice(0, 4).map((place) => (
          <Chip
            key={place.id}
            label={place.name}
            onClick={() => onSelectPlace(place.id)}
            color={place.id === selectedPlaceId ? "primary" : "default"}
            variant={place.id === selectedPlaceId ? "filled" : "outlined"}
            size="small"
          />
        ))}
      </Box>

    <Box sx={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        <Table size="small" stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>Place</TableCell>
              <TableCell>City</TableCell>
              <TableCell>Type</TableCell>
              <TableCell align="right">Rating</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {places.map((place) => (
              <TableRow
                key={place.id}
                hover
                selected={place.id === selectedPlaceId}
                onClick={() => onSelectPlace(place.id)}
                sx={{ cursor: "pointer" }}
              >
                <TableCell>{place.name}</TableCell>
                <TableCell>{place.city}</TableCell>
                <TableCell>{place.type}</TableCell>
                <TableCell align="right">{place.rating}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Paper>
  );
}

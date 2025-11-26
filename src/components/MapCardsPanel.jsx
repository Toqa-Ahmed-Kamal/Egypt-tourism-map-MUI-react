import React from "react";
import {
  Box,
  Paper,
  Typography,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";

export default function MapCardsPanel({
  places,
  selectedPlaceId,
  onSelectPlace,
}) {
  const highlights = places;

  return (
    <Paper
      sx={{
        // شيل المارجن اللي كان بيزق البانِل لتحت
        mt: 2,
        p: 2,
        borderRadius: 4,
        bgcolor: "background.paper",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          pr: 0.5,
        }}
      >
 <Box
  sx={{
    display: "grid",
    gridTemplateColumns: {
      xs: "repeat(2, 1fr)", // موبايل: 2
      sm: "repeat(3, 1fr)", // تابلت صغير: 3
      md: "repeat(4, 1fr)", // من md: 4
      lg: "repeat(5, 1fr)", // شاشات كبيرة: 5 (اختياري)
    },
    gap: 2,
  }}
>

          {highlights.map((place) => {
            const image =
              place.image ||
              "https://images.unsplash.com/photo-1596210999076-3b45c255c61e?auto=format&fit=crop&w=800&q=80";

            return (
              <Card
                key={place.id}
                onClick={() => onSelectPlace(place.id)}
                sx={{
                  cursor: "pointer",
                  border:
                    place.id === selectedPlaceId ? "2px solid" : "1px solid",
                  borderColor:
                    place.id === selectedPlaceId ? "primary.main" : "divider",
                  borderRadius: 3,
                  overflow: "hidden",
                  bgcolor: "background.default",
                  aspectRatio: "1 / 1",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box sx={{ flex: 1, position: "relative" }}>
                  <CardMedia
                    component="img"
                    src={image}
                    alt={place.name}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      position: "absolute",
                      top: 0,
                      left: 0,
                    }}
                  />
                </Box>

                <CardContent
                  sx={{
                    p: 1.5,
                    bgcolor: "background.paper",
                  }}
                >
                  <Typography variant="subtitle2">{place.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {place.city} • {place.type}
                  </Typography>
                  <Typography variant="caption">
                    Rating {place.rating}
                  </Typography>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      </Box>
    </Paper>
  );
}

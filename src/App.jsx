import React from "react";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
} from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import TopNavBar from "./components/TopNavBar";

import { PLACES } from "./placesData";
import SlideLayout from "./components/SlideLayout";
import MapPanel from "./components/MapPanel";
import MapCardsPanel from "./components/MapCardsPanel";
import DataDisplayPanel from "./components/DataDisplayPanel";

export default function App() {
  const [mode, setMode] = React.useState("dark");
  const [selectedPlaceId, setSelectedPlaceId] = React.useState(PLACES[0].id);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [category, setCategory] = React.useState(0);
const PANEL_HEIGHT = "45vh";

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          background: {
            default: mode === "light" ? "#fdf7f0" : "#050509",
            paper: mode === "light" ? "#ffffff" : "#111218",
          },
          text: {
            primary: mode === "light" ? "#111" : "#ffffff",
            secondary: mode === "light" ? "#555" : "#a0a0b0",
          },
          primary: {
            main: "#4e9cff",
          },
        },
        shape: { borderRadius: 5 },
      }),
    [mode]
  );

  const selectedPlace =
    PLACES.find((p) => p.id === selectedPlaceId) || PLACES[0];

  const filteredPlaces = React.useMemo(() => {
    let list = PLACES;

    if (category === 1) list = list.filter((p) => p.type === "Historical");
    else if (category === 2) list = list.filter((p) => p.type === "Beach");
    else if (category === 3) list = list.filter((p) => p.type === "Market");

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q)
      );
    }

    if (!list.find((p) => p.id === selectedPlaceId) && list.length > 0) {
      setSelectedPlaceId(list[0].id);
    }

    return list;
  }, [category, searchTerm, selectedPlaceId]);

  const handleToggleMode = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          height: "100vh",
          bgcolor: "background.default",
          color: "text.primary",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TopNavBar mode={mode} onToggleMode={handleToggleMode} />
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "background.default",
            color: "text.primary",
            display: "none",
          }}
        >
          <Toolbar></Toolbar>
        </AppBar>

<Box
  sx={{
    height: "calc(100vh - 64px)",
    px: 2,
    pb: 2,
    pt: 0,
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      lg: "minmax(260px, 360px) 2.2fr minmax(320px, 420px)",
    },
    gridTemplateRows: { xs: "auto auto auto", lg: "auto auto" },
    columnGap: 2.5,
    rowGap: { xs: 2.5, lg: 0 }, // ← دي اللي هتلزّق الكروت تحت الخريطة
  }}
>

  {/* SlideLayout — العمود 1، الصف 1 فقط */}
  <Box
    sx={{
      gridColumn: { lg: "1 / 2" },
      gridRow: { lg: "1 / 2" },         // <-- كان span 2
      height: { xs: "auto", md: "45vh" },
      bgcolor: "background.paper",
      borderRadius: 4,
      p: 3,
      overflowY: "auto",
    }}
  >
    <SlideLayout
      places={filteredPlaces}
      selectedPlace={selectedPlace}
      selectedPlaceId={selectedPlaceId}
      onSelectPlace={setSelectedPlaceId}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      category={category}
      onCategoryChange={setCategory}
    />
  </Box>

  {/* MapPanel — العمود 2، الصف 1 */}
  <Box sx={{ gridColumn: { lg: "2 / 3" }, gridRow: { lg: "1 / 2" } }}>
    <MapPanel
      places={filteredPlaces}
      selectedPlace={selectedPlace}
      onSelectPlace={setSelectedPlaceId}
      mapHeight="45vh"
    />
  </Box>

  {/* DataDisplayPanel — العمود 3، يمتد صفّين */}
  <Box sx={{ gridColumn: { lg: "3 / 4" }, gridRow: { lg: "1 / span 2" }, minHeight: 0 }}>
    <DataDisplayPanel
      places={filteredPlaces}
      selectedPlaceId={selectedPlaceId}
      selectedPlace={selectedPlace}
      onSelectPlace={setSelectedPlaceId}
      category={category}
      onCategoryChange={setCategory}
    />
  </Box>

  {/* MapCardsPanel — الصف 2 تحت الخريطة مباشرة (الأعمدة 1 و 2) */}
  <Box sx={{ gridColumn: { lg: "1 / 3" }, gridRow: { lg: "2 / 3" }, minHeight: 0 }}>
    <MapCardsPanel
      places={filteredPlaces}
      selectedPlaceId={selectedPlaceId}
      onSelectPlace={setSelectedPlaceId}
    />
  </Box>
</Box>

      </Box>
    </ThemeProvider>
  );
}

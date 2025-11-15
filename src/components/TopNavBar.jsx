import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Box,
  Avatar,
} from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";

export default function TopNavBar({ mode, onToggleMode }) {
  const [active, setActive] = React.useState("dashboard");

  const handleNavClick = (key) => {
    setActive(key);
  };

  return (
<AppBar
  position="static"
  elevation={0}
  sx={{
    bgcolor: "background.default",
    color: "text.primary",
    borderBottom: 0,
  }}
>


      <Toolbar>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, fontWeight: 600, letterSpacing: 1 }}
        >
          Tourism Dashboard
        </Typography>

        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 1,
            mr: 2,
          }}
        >
          <Button
            size="small"
            onClick={() => handleNavClick("dashboard")}
            sx={{
              textTransform: "none",
              fontSize: 14,
              borderRadius: 999,
              px: 2,
              bgcolor:
                active === "dashboard" ? "primary.main" : "transparent",
              color: active === "dashboard" ? "common.white" : "text.primary",
              "&:hover": {
                bgcolor:
                  active === "dashboard"
                    ? "primary.dark"
                    : "action.hover",
              },
            }}
          >
            Dashboard
          </Button>
          <Button
            size="small"
            onClick={() => handleNavClick("map")}
            sx={{
              textTransform: "none",
              fontSize: 14,
              borderRadius: 999,
              px: 2,
              bgcolor: active === "map" ? "primary.main" : "transparent",
              color: active === "map" ? "common.white" : "text.primary",
              "&:hover": {
                bgcolor:
                  active === "map" ? "primary.dark" : "action.hover",
              },
            }}
          >
            Map
          </Button>
          <Button
            size="small"
            onClick={() => handleNavClick("places")}
            sx={{
              textTransform: "none",
              fontSize: 14,
              borderRadius: 999,
              px: 2,
              bgcolor: active === "places" ? "primary.main" : "transparent",
              color: active === "places" ? "common.white" : "text.primary",
              "&:hover": {
                bgcolor:
                  active === "places" ? "primary.dark" : "action.hover",
              },
            }}
          >
            Places
          </Button>
          <Button
            size="small"
            onClick={() => handleNavClick("stats")}
            sx={{
              textTransform: "none",
              fontSize: 14,
              borderRadius: 999,
              px: 2,
              bgcolor: active === "stats" ? "primary.main" : "transparent",
              color: active === "stats" ? "common.white" : "text.primary",
              "&:hover": {
                bgcolor:
                  active === "stats" ? "primary.dark" : "action.hover",
              },
            }}
          >
            Statistics
          </Button>
        </Box>

        <IconButton color="inherit" onClick={onToggleMode} sx={{ mr: 1 }}>
          {mode === "light" ? <Brightness4 /> : <Brightness7 />}
        </IconButton>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" sx={{ display: { xs: "none", sm: "block" } }}>
          Toqa Kamal
          </Typography>
          <Avatar sx={{ width: 28, height: 28 }}>T</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

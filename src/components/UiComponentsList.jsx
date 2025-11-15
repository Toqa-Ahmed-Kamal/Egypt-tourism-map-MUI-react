import React from "react";
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

const sections = [
  {
    title: "Buttons",
    items: ["Primary", "Secondary", "Disabled", "Outlined"],
  },
  {
    title: "Typography",
    items: ["Headings", "Body text", "Captions"],
  },
  {
    title: "Layout Components",
    items: ["Grid", "Box", "Container"],
  },
  {
    title: "Forms",
    items: ["TextFields", "Selects", "Checkboxes", "Radio Buttons"],
  },
  {
    title: "Navigation",
    items: ["AppBar", "Toolbar", "Drawer", "Tabs"],
  },
  {
    title: "Data Display",
    items: ["Cards", "Tables", "Chips", "Tooltips"],
  },
];

export default function UiComponentsList() {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 4,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        height: "100%",
      }}
    >
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        UI Components
      </Typography>
      <Divider />

      {sections.map((section) => (
        <Box key={section.title} sx={{ mt: 2 }}>
          <Typography variant="subtitle1" fontWeight="bold">
            {section.title}:
          </Typography>
          <List dense sx={{ pl: 2 }}>
            {section.items.map((item) => (
              <ListItem key={item} sx={{ py: 0.3 }}>
                <ListItemText primary={`• ${item}`} />
              </ListItem>
            ))}
          </List>
        </Box>
      ))}
    </Paper>
  );
}

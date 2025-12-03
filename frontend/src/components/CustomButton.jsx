import React from "react";
import { Button } from "@mui/material";

export default function CustomButton({ children, onClick }) {
  return (
    <Button
      variant="contained"
      onClick={onClick}
      sx={{
        backgroundColor: "#6DF1C8",      // Lotus Green Neon
        color: "#0A0F0D",                 // Deep Void for text
        fontWeight: "bold",
        "&:hover": {
          backgroundColor: "#54d4ac",    // Slightly darker on hover
        },
        borderRadius: "8px",
        textTransform: "none",
        paddingX: 3,
        paddingY: 1,
      }}
    >
      {children}
    </Button>
  );
}

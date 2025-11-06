import React from "react";
import { Card, CardMedia, CardContent, Typography } from "@mui/material";

export default function AnimeCard({ anime, onClick }) {
  return (
    <Card
      onClick={onClick}
      sx={{
        backgroundColor: "#1F2A34",
        color: "#E3E8F2",
        borderRadius: "12px",
        cursor: "pointer",
        transition: "0.25s",
        height: "280px",               // ✅ FIXED HEIGHT
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        "&:hover": {
          boxShadow: "0 0 10px rgba(109,241,200,0.25)",
          transform: "scale(1.03)",
        },
      }}
    >
      {anime.imageVersionRoute && <CardMedia
        component="img"
        image={anime.imageVersionRoute}
        alt={anime.title}
        sx={{
          height: "190px",             // ✅ FIXED IMAGE HEIGHT
          width: "100%",
          objectFit: "cover",
          borderTopLeftRadius: "12px",
          borderTopRightRadius: "12px",
        }}
      />}

      <CardContent
        sx={{
          textAlign: "center",
          padding: "6px",
          flexGrow: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: "bold", fontSize: "15px", color: "#E3E8F2" }}
        >
          {anime.title}
        </Typography>
      </CardContent>
    </Card>
  );
}

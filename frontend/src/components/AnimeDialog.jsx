import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from "@mui/material";
import axios from "axios";
export default function AnimeDialog({ open, anime, isSubscribed, onClose, onToggle, setSubscriptions }) {
  if (!anime) return null;

  const handleClick = async () => {
    try {
      const response = await axios.post(isSubscribed ? "http://localhost:3000/api/v1/unsubscribeFromAnime" : "http://localhost:3000/api/v1/subscribeToAnime", {
        username: localStorage.getItem("anime_tracker_username"),
        anime: anime.title,
      });

      if (isSubscribed) {
        setSubscriptions((prev) => prev.filter((a) => a !== anime.title));
      } else {
        setSubscriptions((prev) => [...prev, anime.title]);
      }
      onToggle();
    }
    catch (err) {
      console.error("Failed to update subscription:", err);
      return;
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{anime.title}</DialogTitle>
      <DialogContent>
        <Typography>{anime.synopsis}</Typography>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={handleClick}>
          {isSubscribed ? "Unsubscribe" : "Subscribe"}
        </Button>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from "@mui/material";

export default function AnimeDialog({ open, anime, isSubscribed, onClose, onToggle }) {
  if (!anime) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{anime.title}</DialogTitle>
      <DialogContent>
        <Typography>{anime.synopsis}</Typography>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={onToggle}>
          {isSubscribed ? "Unsubscribe" : "Subscribe"}
        </Button>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

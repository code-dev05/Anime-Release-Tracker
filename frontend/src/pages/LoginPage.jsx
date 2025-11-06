import React, { useState, useEffect } from "react";
import { Container, Card, Typography, TextField, Button, Box } from "@mui/material";
import { loginUser, isLoggedIn } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setU] = useState("");
  const [password, setP] = useState("");

  useEffect(() => {
    if (isLoggedIn()) navigate("/dashboard");
  }, [navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!username || !password) return alert("Enter all fields");
    loginUser(username);
    navigate("/dashboard");
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Card sx={{ p: 4 }}>
        <Typography variant="h4">Login</Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <TextField fullWidth label="Username" variant="filled" onChange={e => setU(e.target.value)} />
          <TextField fullWidth label="Password" type="password" variant="filled" onChange={e => setP(e.target.value)} sx={{ mt: 2 }} />

          <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
            <Button variant="contained" type="submit">Login</Button>
            <Button variant="outlined" onClick={() => navigate("/register")}>Register</Button>
          </Box>
        </Box>
      </Card>
    </Container>
  );
}

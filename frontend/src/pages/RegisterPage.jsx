import React, { useState, useEffect } from "react";
import { Container, Card, Typography, TextField, Button, Box } from "@mui/material";
import { loginUser, isLoggedIn } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [username, setU] = useState("");
  const [email, setE] = useState("");
  const [password, setP] = useState("");

  useEffect(() => {
    if (isLoggedIn()) navigate("/dashboard");
  }, [navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!username || !email || !password) {
      return alert("Enter all fields");
    }

    loginUser(username);

    await axios.post("http://localhost:3000/api/v1/register", {
      username, email, password
    })
    
    navigate("/dashboard");
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Card sx={{ p: 4 }}>
        <Typography variant="h4">Register</Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <TextField fullWidth label="Username" variant="filled" onChange={e => setU(e.target.value)} />
          <TextField fullWidth label="Email" type="email" variant="filled" onChange={e => setE(e.target.value)} sx={{ mt: 2 }} />
          <TextField fullWidth label="Password" type="password" variant="filled" onChange={e => setP(e.target.value)} sx={{ mt: 2 }} />

          <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
            <Button variant="contained" type="submit">Register</Button>
            <Button variant="outlined" onClick={() => navigate("/login")}>Login</Button>
          </Box>
        </Box>
      </Card>
    </Container>
  );
}

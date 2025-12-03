import React, { useState, useEffect } from "react";
import { Container, Typography, Grid, Card, CardContent, Box } from "@mui/material";
import CustomButton from "../components/CustomButton";
import Navbar from "../components/Navbar";
import AnimeCard from "../components/AnimeCard";
import AnimeDialog from "../components/AnimeDialog";
import { isLoggedIn, getLoggedInUser } from "../utils/auth";
import { getUserSubscriptions, saveUserSubscriptions } from "../utils/storage";
import { ANIMES } from "../utils/mockData";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [streamingThisWeek, setStreamingThisWeek] = useState([]);
  const username = getLoggedInUser();

  useEffect(() => {
    if (!isLoggedIn()) navigate("/login");
    else {
      setSubscriptions(getUserSubscriptions(username));
    }
  }, [navigate, username]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:3000/api/v1/getSubscriptions", {
          params: { username }
        });
        setSubscriptions(response.data);
        console.log(response.data)
      } catch (err) {
        console.log(err);
      }
    }
    fetchData();
  }, [])

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:3000/api/v1/animesStreamingWeek");
        setStreamingThisWeek(response.data)
        console.log(response.data)
      } catch (err) {
        console.log(err);
      }
    }
    fetchData();
  }, [])

  function openAnime(anime) {
    setSelectedAnime(anime);
    setDialogOpen(true);
  }

  function toggleSubscription() {
    let updated;
    if (subscriptions.includes(selectedAnime.title)) {
      updated = subscriptions.filter(a => a !== selectedAnime.title);
    } else {
      updated = [...subscriptions, selectedAnime.title];
    }
    setSubscriptions(updated);
    saveUserSubscriptions(username, updated);
  }

  const invokeLambda = async () => {
    try {
      await axios.get("http://localhost:3000/api/v1/invokeLambda");
    } catch (err) {
      console.error("Failed to invoke lambda:", err);
      return;
    }
  }

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#6DF1C8",
              fontWeight: "bold",
            }}
          >
            Your Followed Shows
          </Typography>

          <CustomButton onClick={invokeLambda}>
            Invoke Lambda
          </CustomButton>
        </Box>

        <Box sx={{ mt: 1 }}>
          {subscriptions.length === 0 ? (
            <Typography sx={{ color: "#93B3FE" }}>
              You are not following any anime yet.
            </Typography>
          ) : (
            <Grid container spacing={2}>
              {subscriptions.map((anime, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card
                    sx={{
                      backgroundColor: "#1F2A34",
                      color: "#E3E8F2",
                      borderRadius: "12px",
                      cursor: "pointer",
                      transition: "0.25s",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      "&:hover": {
                        boxShadow: "0 0 10px rgba(109,241,200,0.25)",
                        transform: "scale(1.03)",
                      },
                    }}
                  >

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
                        {anime}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        <Typography
          variant="h6"
          sx={{
            color: "#6DF1C8",
            mt: 3,
            mb: 1,
            fontWeight: "bold",
          }}
        >
          Animes Airing This Week
        </Typography>

        <Grid container spacing={2} alignItems="stretch">
          {streamingThisWeek.map((a, index) => (
            <Grid item xs={12} sm={6} md={3} key={index} sx={{ display: "flex" }}>
              <AnimeCard anime={a} onClick={() => openAnime(a)} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <AnimeDialog
        open={dialogOpen}
        anime={selectedAnime}
        isSubscribed={selectedAnime && subscriptions.includes(selectedAnime?.title)}
        onClose={() => setDialogOpen(false)}
        onToggle={toggleSubscription}
        setSubscriptions={setSubscriptions}
      />
    </>
  );
}

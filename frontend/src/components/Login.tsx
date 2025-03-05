import React, { useState } from "react";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';

import { useNavigate } from "react-router-dom";
import SignInWithGoogle from "./SignInWithGoogle";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        email,
        password, 
      });

      if (response.status === 200) {
        const { token, user } = response.data;
        localStorage.setItem("token", token); // Store JWT token
        localStorage.setItem("user", JSON.stringify(user)); // Store user info
        toast.success("User logged in successfully", { position: "top-center", autoClose: 1500 });
        navigate("/"); // Navigate to profile page
      }
    } catch (error) {
      console.error("Login error:", error.response?.data?.message);
      toast.error(error.response?.data?.message || "Login failed", { position: "top-center", autoClose: 1500 });
    }
  };

  return (
    <Container maxWidth="sm">
      <Card sx={{ mt: 5, p: 3, borderRadius: 2, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" component="h1" align="center" gutterBottom>
            Login
          </Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Email Address"
                  fullWidth
                  required
                  type="email"
                  variant="outlined"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Password"
                  fullWidth
                  required
                  type="password"
                  variant="outlined"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Grid>

              <Grid item xs={12}>
                <Button type="submit" fullWidth variant="contained" color="primary">
                  Login
                </Button>
              </Grid>

              <Grid item xs={12}>
                <SignInWithGoogle />
              </Grid>
            </Grid>

            <Typography variant="body2" align="center" sx={{ mt: 2 }}>
              New user?{" "}
              <Button
                color="primary"
                onClick={() => navigate("/register")}
                sx={{ textTransform: "none" }}
              >
                Register Here
              </Button>
            </Typography>
          </Box>
          <ToastContainer />
        </CardContent>
      </Card>
    </Container>
  );
}

export default Login;

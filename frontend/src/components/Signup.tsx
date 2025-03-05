import React, { useState } from "react";
import { TextField, Button, Container, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(form)); 
    navigate("/login");
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 5, textAlign: "center" }}>
        <Typography variant="h5">Sign Up</Typography>
      </Box>
      <form onSubmit={handleSubmit}>
        <TextField label="Name" fullWidth margin="normal" name="name" onChange={handleChange} required />
        <TextField label="Email" type="email" fullWidth margin="normal" name="email" onChange={handleChange} required />
        <TextField label="Password" type="password" fullWidth margin="normal" name="password" onChange={handleChange} required />
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
          Signup
        </Button>
      </form>
    </Container>
  );
};

export default Signup;

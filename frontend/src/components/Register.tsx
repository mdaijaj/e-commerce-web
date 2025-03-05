import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Grid,
  MenuItem,
} from "@mui/material";
import axios from "axios";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [role, setRole] = useState("");
  const [mobile, setMobile] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/signup", {
        first_name: fname,
        last_name: lname,
        email,
        password,
        role,
        mobile,
      });

      console.log("response", response)

      if (response.status === 201) {
        toast.success("User Registered Successfully!", {
          position: "top-center",
        });
        navigate("/login");
      } else {
        toast.error("Registration failed, please try again.", {
          position: "bottom-center",
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!", {
        position: "bottom-center",
      });
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        component="form"
        onSubmit={handleRegister}
        sx={{
          mt: 4,
          p: 3,
          borderRadius: 2,
          boxShadow: 3,
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="h5" component="h1" gutterBottom align="center">
          Sign Up
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="First Name"
              fullWidth
              required
              variant="outlined"
              onChange={(e) => setFname(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Last Name"
              fullWidth
              variant="outlined"
              onChange={(e) => setLname(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Email Address"
              fullWidth
              required
              type="email"
              variant="outlined"
              onChange={(e) => setEmail(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Mobile Number"
              fullWidth
              required
              type="tel"
              variant="outlined"
              onChange={(e) => setMobile(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Password"
              fullWidth
              required
              type="password"
              variant="outlined"
              onChange={(e) => setPassword(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              select
              label="Role"
              fullWidth
              required
              variant="outlined"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <MenuItem value="User">User</MenuItem>
              <MenuItem value="Admin">Admin</MenuItem>
              <MenuItem value="Vendor">Vendor</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <Button type="submit" fullWidth variant="contained" color="primary">
              Sign Up
            </Button>
          </Grid>
        </Grid>

        <Typography variant="body2" align="center" sx={{ mt: 2 }}>
          Already registered?{" "}
          <Button
            color="primary"
            onClick={() => navigate("/login")}
            sx={{ textTransform: "none" }}
          >
            Login
          </Button>
        </Typography>
      </Box>
    </Container>
  );
}

export default Register;

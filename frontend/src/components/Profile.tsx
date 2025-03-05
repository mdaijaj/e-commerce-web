import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Typography,
  CircularProgress,
} from "@mui/material";

function Profile() {
  const [userDetails, setUserDetails] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        const docRef = doc(db, "Users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserDetails(docSnap.data());
        } else {
          console.log("User data not found");
        }
      } else {
        navigate("/login");
      }
    });

    return () => unsubscribe(); 
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/login");
    } catch (error) {
      console.error("Error logging out:", error.message);
    }
  };

  return (
    <Container maxWidth="sm">
      <Card sx={{ mt: 5, p: 3, borderRadius: 2, boxShadow: 3, textAlign: "center" }}>
        {userDetails ? (
          <CardContent>
            <Avatar
              src={userDetails.photo || "https://via.placeholder.com/150"}
              sx={{ width: 100, height: 100, margin: "auto", mb: 2 }}
            />
            <Typography variant="h5" gutterBottom>
              Welcome, {userDetails.firstName} 🙏
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Email: {userDetails.email}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              First Name: {userDetails.firstName}
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              sx={{ mt: 3 }}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </CardContent>
        ) : (
          <Box display="flex" justifyContent="center" alignItems="center" height="200px">
            <CircularProgress />
          </Box>
        )}
      </Card>
    </Container>
  );
}

export default Profile;

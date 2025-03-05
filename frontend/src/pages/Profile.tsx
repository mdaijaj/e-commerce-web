import React, { useContext } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { AuthContext } from '../context/AuthContext';

const Profile: React.FC = () => {
  const { user, logout } = useContext(AuthContext)!;

  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h5">Profile</Typography>
      <Typography variant="body1">Email: {user?.email}</Typography>
      <Button variant="contained" color="secondary" onClick={logout}>
        Logout
      </Button>
    </Box>
  );
};

export default Profile;

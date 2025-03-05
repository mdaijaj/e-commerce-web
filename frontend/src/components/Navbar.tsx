import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Button, Typography, Box, IconButton, Badge, Menu, MenuItem, Avatar } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HomeIcon from "@mui/icons-material/Home";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import { useCart } from "../context/CartContext";

const Navbar: React.FC = () => {
  const [user, setUser] = useState<{ first_name: string; last_name: string; email: string } | null>(null);
  const navigate = useNavigate();
  const { cart } = useCart();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null); 

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);


 const handleLogout = () => {
    localStorage.removeItem("user"); 
    localStorage.removeItem("token"); 
    localStorage.removeItem("cart"); 
    setUser(null);
    navigate("/");
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };


  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: "#1976d2",
        boxShadow: 3,
        width: "100vw",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Avatar
          alt="ZIMOZI Logo"
          src="https://mail.google.com/mail/u/1?ui=2&ik=6b0f093f72&attid=0.1&permmsgid=msg-f:1825191845497927117&th=195462502dd7f5cd&view=fimg&fur=ip&permmsgid=msg-f:1825191845497927117&sz=s0-l75-ft&attbid=ANGjdJ_Ua4_hOgTwXetZVAbX225rIh-rlcNXmpc5HrMecheX3KmRKrHb52LxrC36Q1CsA_n5H1D03AcSGOY4NL30EvQ8IuQrphzK4kwh6z5JkSIlzo22eYfY7WEwcOk&disp=emb&zw"
          sx={{ width: 50, height: 50, mr: 1 }}
        />
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            ZIMOZI Shopping
          </Typography>
        </Box>

        {/* Navigation Links */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/products">All Products</Button>
          <Button color="inherit" component={Link} to="/mobile">Mobile</Button>
          <Button color="inherit" component={Link} to="/fashion">Fashion</Button>
          <Button color="inherit" component={Link} to="/electronics">Electronics</Button>
          <Button color="inherit" component={Link} to="/computer">Computer</Button>
        </Box>

        {/* Navigation Icons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton color="inherit" component={Link} to="/">
            <HomeIcon />
          </IconButton>
          <IconButton color="inherit" component={Link} to="/cart">
            <Badge badgeContent={cart.length} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          {user ? (
            <>
              <IconButton color="inherit" onClick={handleMenuOpen}>
                <Avatar sx={{ bgcolor: "white", color: "#1976d2" }}>
                  {user.first_name.charAt(0)}
                </Avatar>
              </IconButton>

              {/* Profile Dropdown Menu */}
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={() => { handleMenuClose(); navigate("/profile"); }}>
                  Profile
                </MenuItem>
                <MenuItem onClick={() => { handleMenuClose(); navigate("/orders"); }}>
                  Order List
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Button color="inherit" component={Link} to="/login" startIcon={<LoginIcon />}>
              Login
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

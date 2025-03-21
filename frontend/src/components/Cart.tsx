import { useEffect, useState } from "react";
import {
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
  Container,
  Divider,
  Box,
  ListItemAvatar,
  Avatar,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Navbar from "./Navbar";
import axios from "axios";
import Checkout from "./Checkout";


const Cart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCheckout, setIsCheckout] = useState(false);

  const handleCheckout = () => {
    setIsCheckout(true);
  };

  const fetchCart = async () => {
    try {
      setLoading(true);
        const storedUser = localStorage.getItem("user");
      const userinfo = storedUser ? JSON.parse(storedUser) : null;
  
      if (userinfo && userinfo.id) {
        const API_URL = `http://localhost:5000/api/cart/${userinfo.id}`;
        const response = await axios.get(API_URL);
        console.log("response", response);
        setCart(response.data.items || []);
      } 
      else {
        const localCart = localStorage.getItem("cart");
        console.log("localCart--", localCart)
        let result=localCart ? JSON.parse(localCart) : []
        console.log("result", result)
        setCart(result);
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    fetchCart();
  }, []);


  const handleIncrement = (item) => {  
    setCart((prevCart) =>
      prevCart.map((cartItem) =>
        cartItem.id === item.id
          ? { 
              ...cartItem, 
              quantity: Math.min((cartItem.quantity ?? 1) + 1, cartItem.stock ?? 0) 
            }
          : cartItem
      )
    );
  };
  
  
const handleDecrement = (item) => {
  setCart((prevCart) =>
    prevCart.map((cartItem) =>
      cartItem.id === item.id && cartItem.quantity > 1
        ? { ...cartItem, quantity: cartItem.quantity - 1 }
        : cartItem
    )
  );
};


  // Remove item from cart
  const removeFromCart = async (itemId) => {
    try {
      // const response = await axios.get(`${API_URL}/${itemId}`);
      // if (response.status === 200) {
      //   setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
      // }
      let result= cart.filter((item)=> item.id !== itemId)
      setCart(result)
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const subTotal = cart.reduce((total, item) => total + item?.product?.price * item?.quantity, 0);
  console.log("subTotal", subTotal)

  return (
    <>
      <Navbar />
      <Box sx={{ width: "100vw", minHeight: "100vh", bgcolor: "#f9f9f9", py: 4 }}>
        <Container maxWidth={false} sx={{ width: "90%", maxWidth: "1400px" }}>
          <Typography variant="h4" gutterBottom>
            Shopping Cart
          </Typography>
          {loading ? (
            <Typography variant="body1">Loading cart...</Typography>
          ) : cart.length === 0 ? (
            <Typography variant="body1">Your cart is empty.</Typography>
          ) : (
            <>
              <List sx={{ bgcolor: "white", borderRadius: 2, boxShadow: 2 }}>
                {cart?.map((item) => (
                  <div key={item.id}>
                   {console.log("item---", item)}                    
                    <ListItem
                      secondaryAction={
                        <IconButton edge="end" onClick={() => removeFromCart(item.id)}>
                          <DeleteIcon />
                        </IconButton>
                      }
                    >
                      <ListItemAvatar style={{ margin: "5px" }}>
                        <Avatar src={item.product.images?.[0]?.url || ""} alt={item.name} sx={{ width: 120, height: 120 }} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={item.product?.name}
                        secondary={
                          <>
                            <p>Price: ₹{item.product?.price}</p>
                            <p>Category: {item.product?.categoryId}</p>
                            <p
                              style={{
                                color: item.product?.stock <= 0 ? "red" : "green",
                                fontWeight: item.product?.stock <= 0 ? "bold" : "normal",
                              }}
                            >
                              {item.product?.stock > 0 ? `In Stock: ${item.product?.stock}` : "Out of Stock"}
                            </p>
                            <p>Rating: 4 ⭐</p>
                            <Box display="flex" alignItems="center" mt={1}>
                              <IconButton onClick={() => handleDecrement(item)} disabled={item.quantity <= 1}>
                                <RemoveIcon />
                              </IconButton>
                              <Typography sx={{ mx: 2 }}>{item.quantity}</Typography>
                              <IconButton onClick={() => handleIncrement(item)} disabled={item.stock <= 0}>
                                <AddIcon />
                              </IconButton>
                            </Box>
                          </>
                        }
                      />
                    </ListItem>
                    <Divider />
                  </div>
                ))}
              </List>
              <Box mt={3} p={2} bgcolor="white" borderRadius={2} boxShadow={2} textAlign="right">
                <Typography variant="h6">Subtotal: ₹{subTotal.toFixed(2)}</Typography>
                <div>
                {!isCheckout ? (
                  <div>
                    <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleCheckout}>
                      Proceed to Checkout
                    </Button>
                  </div>
                ) : (
                  <Checkout />
                )}
              </div>
              </Box>
            </>
          )}
        </Container>
      </Box>
    </>
  );
};

export default Cart;

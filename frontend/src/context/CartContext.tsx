import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null); 

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }

    axios.get("/api/auth/me") 
      .then((response) => {
        if (response.data.user) {
          setUser(response.data.user);
          syncLocalCartToDB(response.data.user.id); // Sync cart if user logs in
        }
      })
      .catch(() => setUser(null)); 
  }, []);

  // Sync Local Cart to DB after Login
  const syncLocalCartToDB = async (userId) => {
    const localCart = JSON.parse(localStorage.getItem("cart")) || [];
    if (localCart.length > 0) {
      await axios.post("/api/cart/sync", { cartItems: localCart });
      localStorage.removeItem("cart");
    }
  };

  useEffect(() => {
    if (!user) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, user]);


  const addToCart = async (product) => {
    if (user) {
      try {
        const response = await axios.post("/api/addToCart", {
          productId: product.id,
          quantity: 1,
        });
        if (response.data.success) {
          setCart([...cart, product]);
        }
      } catch (error) {
        console.error("Error adding to cart:", error);
      }
    } else {
      setCart([...cart, product]);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, user }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useProduct } from "../context/ProductContext";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
} from "@mui/material";
import Navbar from "./Navbar";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';


const Products = () => {
  const { setSelectedProduct } = useProduct();
  const { cart, addToCart } = useCart();


  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/all_categories");
      console.log("Categories API Response:", response);
      setCategories([{name: "All", id: 0}, ...response.data]); 
    } catch (err) {
      console.error("Error fetching categories:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/product_lists"); 
      console.log("response", response);
      setProducts(response.data); 
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(err.message);
    } finally {
      setLoading(false);  
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);


const handleAddToCart = async (product) => {
  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      let userInfo = JSON.parse(storedUser);
      const response = await axios.post("http://localhost:5000/api/addToCart", {
        productId: product.id,
        quantity: 1,
        userId: userInfo.id,
      });

      if (response.data.success) {
        addToCart(product);
        alert("Product added to cart successfully!");
      } else {
        alert("Failed to add product to cart.");
      }
    } 
    else {
      let cartData = JSON.parse(localStorage.getItem("cart")) || { product: [] }; 
      const existingProduct = cartData?.product.find((item) => item.id === product.id);
    
      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        cartData.product.push({ ...product, quantity: 1 }); 
      }
    
      localStorage.setItem("cart", JSON.stringify(cartData));
      toast.success("Product added to cart locally!", { position: "top-right", autoClose: 1500 });
    }    
  } catch (error) {
    console.error("Error adding to cart:", error);
    toast.error(error.response?.data?.message || "An error occurred while adding to the cart.", { position: "top-right", autoClose: 1500 });
  }
};

const handleCategoryChange = (event) => {
  setCategory(event.target.value);
};

const handlePriceChange = (_, newValue) => {
  setPriceRange(newValue);
};

const filteredProducts = products.filter((product) =>
  (category === "All" || category === 0 || product.categoryId === category) &&
  product.price >= priceRange[0] && product.price <= priceRange[1]
);

  return (
    <>
      <Navbar />
      <Box sx={{ width: "100vw", minHeight: "100vh", bgcolor: "#f9f9f9", py: 5, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Typography variant="h4" fontWeight="bold" textAlign="center" mb={3}>
          Featured Products
        </Typography>

        {loading ? (
          <Typography variant="h6">Loading products...</Typography>
        ) : error ? (
          <Typography variant="h6" color="error">{error}</Typography>
        ) : (
          <>
            {/* Filters */}
            <Box sx={{ display: "flex", gap: 3, mb: 4, width: "90%", maxWidth: "1400px", justifyContent: "center" }}>
              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Category</InputLabel>
                <Select value={category} onChange={handleCategoryChange} label="Category">
                  {categories?.map((cat) => (
                    <MenuItem key={cat} value={cat.id}>
                      {cat.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Box sx={{ width: 300 }}>
                <Typography gutterBottom>Price Range (₹{priceRange[0]} - ₹{priceRange[1]})</Typography>
                <Slider
                  value={priceRange}
                  onChange={handlePriceChange}
                  min={0}
                  max={5000}
                  step={100}
                  valueLabelDisplay="auto"
                />
              </Box>
            </Box>

            {/* Product Listing */}
            <Grid container spacing={3} sx={{ width: "90%", maxWidth: "1400px", justifyContent: "center" }}>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                    <Card sx={{ width: "100%", transition: "0.3s", "&:hover": { transform: "scale(1.05)" } }}>
                      <Link
                        to="/product-details"
                        onClick={() => setSelectedProduct(product)}
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        <CardMedia component="img" height="250" image={product.images[0].url} alt={product.name} />
                        <CardContent>
                          <Typography variant="h6" fontWeight="bold">{product.name}</Typography>
                          <Typography variant="body1" color="text.secondary">₹{product.price}</Typography>
                          <Typography variant="body1" color="text.secondary">{product.category}</Typography>
                          <Typography variant="body1" color="text.secondary">{product.stock}</Typography>
                        </CardContent>
                      </Link>
                      <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={() => handleAddToCart(product)}
                        sx={{ mt: 1 }}
                      >
                        Add to Cart
                      </Button>
                    </Card>
                  </Grid>
                ))
              ) : (
                <Typography variant="h6" color="text.secondary">
                  No products found
                </Typography>
              )}
            </Grid>
          </>
        )}
      </Box>
      <ToastContainer/>
    </>
  );
};

export default Products;

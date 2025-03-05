import React, { useState, useEffect } from "react";
import ReactImageMagnify from "react-image-magnify";
import { Box, Button, Typography, Grid, Card, CardMedia, Stack, TextField } from "@mui/material";
import { useProduct } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { toast } from "react-toastify";
import {reviewsList} from '../data/product'

const ProductDetails = () => {
  const { selectedProduct } = useProduct();
  const navigate = useNavigate();
  
  if (!selectedProduct) {
    navigate("/");
    return null;
  }

  const [selectedImage, setSelectedImage] = useState(selectedProduct.images[0].url);
  const [reviews, setReviews] = useState([]); 
  const [newReview, setNewReview] = useState("");

  const fetchReviews = async () => {
    try {
      // const response = await axios.get(`http://localhost:5000/api/reviews/${selectedProduct.id}`);
      setReviews(reviewsList || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [selectedProduct.id]);

  const handleAddReview = async () => {
    if (!newReview.trim()) {
      toast.error("Review cannot be empty!", { position: "top-right", autoClose: 1500 });
      return;
    }
    try {
      const newReviewObj = {
        id: reviews.length + 1,
        text: newReview,
        createdAt: new Date().toISOString(),
      };
      setReviews((prevReviews) => [...prevReviews, newReviewObj]);
      reviewsList.push(newReviewObj);
      setNewReview(""); 
      toast.success("Review added successfully!", { position: "top-right", autoClose: 1500 });
    } catch (error) {
      console.error("Error adding review:", error);
      toast.error("Failed to add review!", { position: "top-right", autoClose: 1500 });
    }
  };
  

  return (
    <>
      <Navbar />
      <Box sx={{ maxWidth: "1200px", mx: "auto", p: 3 }}>
        <Grid container spacing={4}>
          {/* Left Section: Product Images */}
          <Grid item xs={12} md={6}>
            <Card sx={{ p: 2, borderRadius: 2, boxShadow: 3 }}>
              <ReactImageMagnify
                {...{
                  smallImage: {
                    alt: selectedProduct.name,
                    isFluidWidth: true,
                    src: selectedImage,
                  },
                  largeImage: {
                    src: selectedImage,
                    width: 1500,
                    height: 1500,
                  },
                  enlargedImageContainerClassName: "magnifier-container",
                }}
              />
            </Card>
            <Stack direction="row" spacing={1} mt={2} justifyContent="center">
              {selectedProduct.images.map((img, index) => (
                <CardMedia
                  key={index}
                  component="img"
                  image={img.url}
                  alt={`Thumbnail ${index}`}
                  onClick={() => setSelectedImage(img.url)}
                  sx={{
                    width: 64,
                    height: 64,
                    objectFit: "cover",
                    borderRadius: 1,
                    cursor: "pointer",
                    transition: "transform 0.2s",
                    border: selectedImage === img.url ? "2px solid blue" : "none",
                    "&:hover": { transform: "scale(1.1)" },
                  }}
                />
              ))}
            </Stack>
          </Grid>

          {/* Right Section: Product Details */}
          <Grid item xs={12} md={6}>
            <Typography variant="h4" fontWeight="bold">
              {selectedProduct.name}
            </Typography>
            <Typography variant="body1" color="text.secondary" mt={1}>
              {selectedProduct.description}
            </Typography>
            <Box mt={2} display="flex" alignItems="center">
              <Typography variant="h5" fontWeight="bold" color="green">
                ₹{selectedProduct.price - (selectedProduct.price * 10) / 100}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ textDecoration: "line-through", ml: 2 }}>
                ₹{selectedProduct.price}
              </Typography>
              <Typography variant="body1" color="red" sx={{ ml: 2 }}>
                25 % off
              </Typography>
            </Box>
            <Box mt={3} display="flex" gap={2}>
              <Button variant="contained" color="primary" size="large">
                Buy Now
              </Button>
              <Button variant="outlined" color="secondary" size="large">
                Add to Cart
              </Button>
            </Box>

            {/* Review Section */}
            <Box mt={4}>
              <Typography variant="h6" fontWeight="bold">
                Customer Reviews
              </Typography>
              {reviews.length > 0 ? (
                <Box mt={2}>
                  {reviews.map((review, index) => (
                    <Box key={index} sx={{ p: 2, border: "1px solid #ddd", borderRadius: 2, mt: 1 }}>
                      <Typography variant="body1">{review.text}</Typography>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography color="text.secondary" mt={2}>
                  No reviews yet.
                </Typography>
              )}

              {/* Add Review Input */}
              <Box mt={3}>
                <TextField
                  fullWidth
                  label="Write a review..."
                  variant="outlined"
                  value={newReview}
                  onChange={(e) => setNewReview(e.target.value)}
                  multiline
                  rows={2}
                />
                <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleAddReview}>
                  Submit Review
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ProductDetails;

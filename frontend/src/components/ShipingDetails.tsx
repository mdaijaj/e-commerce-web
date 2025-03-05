import { useState } from "react";
import { TextField, Button, Container, Typography } from "@mui/material";

const ShippingForm = ({ onSubmit }) => {
  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const handleChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(shippingInfo);
  };

  return (
    <Container>
      <Typography variant="h5" style={{textAlign: "left", padding: "20px"}}>Shipping Details</Typography>
      <form onSubmit={handleSubmit} style={{margin: "30px"}}>
        <TextField label="Full Name" name="fullName" fullWidth onChange={handleChange} required />
        <TextField label="Address" name="address" fullWidth onChange={handleChange} required />
        <TextField label="City" name="city" fullWidth onChange={handleChange} required />
        <TextField label="Postal Code" name="postalCode" fullWidth onChange={handleChange} required />
        <TextField label="Country" name="country" fullWidth onChange={handleChange} required />
        <Button type="submit" variant="contained" color="primary">Proceed to Payment</Button>
      </form>
    </Container>
  );
};

export default ShippingForm;

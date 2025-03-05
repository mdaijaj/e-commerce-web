import { useState } from "react";
import { FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const PaymentMethod = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("credit_card");

  const handleSubmit = async () => {
    try {
      const apiUrl = "http://localhost:5000/api/checkout";
      const storedUser = localStorage.getItem("user");
      const userinfo=JSON.parse(storedUser)
      console.log("userinfo", userinfo)
      
      const payload = {
        userId: userinfo?.id, 
        paymentMethod, 
      };

      const response = await axios.post(apiUrl, payload);
      if (response.status === 201) {
        console.log("Order placed successfully:", response.data);
        navigate("/order", { state: { order: response.data.order } });
      }
    } catch (error) {
      console.error("Checkout Error:", error.response?.data || error.message);
    }
  };
  

  return (
    <FormControl component="fieldset">
      <FormLabel component="legend">Select Payment Method</FormLabel>
      <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
        <FormControlLabel value="credit_card" control={<Radio />} label="Credit/Debit Card" />
        <FormControlLabel value="upi" control={<Radio />} label="UPI" />
        <FormControlLabel value="cod" control={<Radio />} label="Cash on Delivery" />
      </RadioGroup>
      <Button variant="contained" color="primary" onClick={handleSubmit}>
        Proceed to Place Order
      </Button>
    </FormControl>
  );
};

export default PaymentMethod;


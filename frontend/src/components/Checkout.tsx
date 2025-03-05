import { useState } from "react";
import ShippingForm from "./ShipingDetails";
import PaymentMethod from "./PaymentMethod";
import { Button } from "@mui/material";

const Checkout = () => {
  const [shippingInfo, setShippingInfo] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
  };

  return (
    <div>
      {!shippingInfo ? (
        <ShippingForm onSubmit={setShippingInfo} />
      ) : !paymentMethod ? (
        <PaymentMethod onSelect={setPaymentMethod} />
      ) : (
        <Button variant="contained" color="success" onClick={handlePlaceOrder}>
          Place Order
        </Button>
      )}

      {orderPlaced && <p>Order successfully placed!</p>}
    </div>
  );
};

export default Checkout;

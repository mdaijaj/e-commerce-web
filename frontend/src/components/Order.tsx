import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const fetchOrders = async () => {
    try {
      const storedUser = localStorage.getItem("user");
      const userinfo=JSON.parse(storedUser)
      console.log("userinfo", userinfo)
      const response = await axios.get(`http://localhost:5000/api/getOrders/${userinfo.id}`);
      
      // Calculate total price for each order
      const ordersWithTotalPrice = response.data.map(order => ({
        ...order,
        totalPrice: order.items.reduce((sum, item) => sum + item.quantity * item.product.price, 0),
      }));

      setOrders(ordersWithTotalPrice);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };


  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
      <Navbar/>
      <h2 style={{textAlign: "center", padding: "10px"}}>Your Orders</h2>
      {orders.length > 0 ? (
        orders.map((order) => (
          <div key={order.id} style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px" }}>
            <h3>Order ID: {order.id}</h3>
            <p>Total Price: ₹{order.totalPrice.toFixed(2)}</p>
            <p>Status: {order.status}</p>
            
            <h4>Items:</h4>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.product.name} - ₹{item.product.price} x {item.quantity} = ₹{(item.quantity * item.product.price).toFixed(2)}
                </li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <p>No orders found.</p>
      )}
    </div>
  );
};

export default Orders;

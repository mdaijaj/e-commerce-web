import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ProductProvider } from "./context/ProductContext";
import Products from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Register from "./components/Register";
import Login from "./components/Login";
import Profile from "./components/Profile"
import PaymentMethod from "./components/PaymentMethod";
import Checkout from "./components/Checkout";
import Orders from "./components/Order";


function App() {
  return (
    <CartProvider> 
      <ProductProvider> 
        <Router>
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/product-details" element={<ProductDetails/>} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<PaymentMethod />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </Router>
      </ProductProvider>
    </CartProvider>
  );
}

export default App;

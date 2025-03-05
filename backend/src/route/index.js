const express = require("express");
const { login, signup,profile  } = require("../controller/auth");
const { getProducts, getProductById, addProduct, addMultipleProducts } = require("../controller/product");
const { addToCart, getCart, syncLocalCartToDB } = require("../controller/cart");
const { checkout, getOrders } = require("../controller/order");
const { addCategory, allCategories, categoryDetails } = require("../controller/category");
const { verifyAdmin } =require('../middleware/auth')

const router = express.Router();

//users
router.post("/signup", signup);
router.post("/login", login);
router.get("/profle/:id", profile);
// router.put("/update_profle/:id", updateProfile);


//products
router.post("/add_product", verifyAdmin, addProduct);
router.get("/product_lists", getProducts);
router.get("/product/:id", getProductById);
router.post("/addMultipleProducts", verifyAdmin, addMultipleProducts);

//cart
router.post("/addToCart", addToCart);
router.get("/cart/:userId", getCart);
router.post("/cart/sync", syncLocalCartToDB);

//orders
router.post("/checkout", checkout);
router.get("/getOrders/:userId", getOrders);

//category master
router.post("/add_category", addCategory);
router.get("/all_categories", allCategories);
router.get("/category_details/:id", categoryDetails);


module.exports = router;

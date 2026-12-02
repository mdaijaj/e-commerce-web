const express = require("express");

const orderController =
  require("../controllers/order");

const router = express.Router();


router.post(
  "/",
  orderController.createOrderDetails
);


router.get(
  "/",
  orderController.getOrders
);


router.get(
  "/:id",
  orderController.getOrderById
);


router.patch(
  "/:id/status",
  orderController.updateOrderStatus
);


router.delete(
  "/:id",
  orderController.deleteOrder
);


module.exports = router;
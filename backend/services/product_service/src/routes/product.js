const express = require("express");

const router = express.Router();

const controller = require("../controllers/product");
const authMiddleware = require("../middleware/auth");
const authorizeRoles = require("../middleware/role");

// Public
router.get("/", controller.getProducts);
router.get("/:id", controller.getProduct);
// Admin/Manager
router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN", "MANAGER"),
  controller.createProduct,
);

router.patch(
  "/:id",
  authMiddleware,
  authorizeRoles("ADMIN", "MANAGER"),
  controller.updateProduct,
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("ADMIN"),
  controller.deleteProduct,
);

module.exports = router;

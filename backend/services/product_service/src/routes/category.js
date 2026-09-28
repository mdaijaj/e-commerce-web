const express = require("express");

const categoryController = require("../controllers/category");
const authMiddleware = require("../middleware/auth");
const roleMiddleware = require("../middleware/role");

const router = express.Router();

// Public routes
router.get("/", categoryController.getCategories);
router.get("/:id", categoryController.getCategoryById);

// Admin / Manager routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  categoryController.createCategory
);

router.patch(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  categoryController.updateCategory
);

// Only Admin can delete
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  categoryController.deleteCategory
);

module.exports = router;
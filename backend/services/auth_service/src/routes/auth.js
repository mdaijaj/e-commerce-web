const express = require("express");
const router =express.Router();

const authController = require("../controllers/auth");
const sessionController = require("../controllers/session");
const authMiddleware = require("../middleware/auth");
const authorizeRoles =require("../middleware/role");

router.post("/register",authController.register);
router.post("/login", authController.login);
router.post("/refresh",sessionController.refresh);
router.post("/logout", sessionController.logout);
router.get("/me", authMiddleware,authController.me);

// Logout all devices
router.post("/logout-all",authMiddleware,sessionController.logoutAll);

// RBAC example
router.get("/admin-test", authMiddleware,authorizeRoles("ADMIN"),(req, res) => {
  res.json({
    success: true,
    message: "Admin access granted"
  });
});

module.exports = router;
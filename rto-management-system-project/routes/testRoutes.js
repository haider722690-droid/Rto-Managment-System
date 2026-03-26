const express = require("express");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

// Normal protected route
router.get("/user", verifyToken, (req, res) => {
  res.json({
    message: "User route accessed",
    user: req.user
  });
});

// Admin only route
router.get("/admin", verifyToken, isAdmin, (req, res) => {
  res.json({
    message: "Admin route accessed"
  });
});

module.exports = router;
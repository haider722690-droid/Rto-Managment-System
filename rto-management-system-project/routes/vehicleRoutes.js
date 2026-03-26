const express = require("express");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const {
  applyVehicle,
  getMyVehicles,
  getAllVehicles,
  updateVehicleStatus
} = require("../controllers/vehicleController");

const router = express.Router();

// Citizen
router.post("/apply", verifyToken, applyVehicle);
router.get("/my", verifyToken, getMyVehicles);

// Admin
router.get("/all", verifyToken, isAdmin, getAllVehicles);
router.put("/status/:id", verifyToken, isAdmin, updateVehicleStatus);

module.exports = router;
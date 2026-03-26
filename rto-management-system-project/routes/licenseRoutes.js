const express = require("express");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const {
  applyLearner,
  submitTest,
  applyPermanent,
  getMyLicenses,
  getAllLicenses,
  updateLicenseStatus
} = require("../controllers/licenseController");

const router = express.Router();

// User
router.post("/learner", verifyToken, applyLearner);
router.post("/test", verifyToken, submitTest);
router.post("/permanent", verifyToken, applyPermanent);
router.get("/my", verifyToken, getMyLicenses);

// Admin
router.get("/all", verifyToken, isAdmin, getAllLicenses);
router.put("/status/:id", verifyToken, isAdmin, updateLicenseStatus);

module.exports = router;
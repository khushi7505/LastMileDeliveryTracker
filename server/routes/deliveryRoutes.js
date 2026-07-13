const express = require("express");
const router = express.Router();

const {
  createDelivery,
  getAllDeliveries,
  getDeliveryById,
  updateDelivery,
  deleteDelivery,
  assignDriver,
  updateDeliveryStatus,
  getDriverDeliveries,
  trackDelivery,
} = require("../controllers/deliveryController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// ==================== ADMIN ROUTES ====================

// Create Delivery
router.post("/", protect, authorize("admin"), createDelivery);

// Update Delivery
router.put("/:id", protect, authorize("admin"), updateDelivery);

// Delete Delivery
router.delete("/:id", protect, authorize("admin"), deleteDelivery);

// Assign Driver
router.patch(
  "/:id/assign-driver",
  protect,
  authorize("admin"),
  assignDriver
);

// ==================== COMMON ROUTES ====================

// Get All Deliveries
router.get("/", protect, getAllDeliveries);

// Driver Deliveries
router.get("/my-deliveries", protect, authorize("agent"), getDriverDeliveries);


router.get("/track/:trackingId", trackDelivery);

// Get Delivery By ID
router.get("/:id", protect, getDeliveryById);

// Update Delivery Status
router.patch("/:id/status", protect, updateDeliveryStatus);



module.exports = router;
const express = require("express");
const router = express.Router();

const {
  getAgents,
  getDriverStats,
  getAllDrivers,
  createDriver,
   updateDriver,
    deleteDriver,
    getAllCustomers,
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");


router.post(
  "/drivers",
  protect,
  authorize("admin"),
  createDriver
);


// Get all agents
router.get(
  "/agents",
  protect,
  authorize("admin"),
  getAgents
);

// Driver statistics
router.get(
  "/driver-stats",
  protect,
  authorize("admin"),
  getDriverStats
);

router.get(
  "/drivers",
  protect,
  authorize("admin"),
  getAllDrivers,
  
);


router.put(
  "/drivers/:id",
  protect,
  authorize("admin"),
  updateDriver
);

router.delete(
  "/drivers/:id",
  protect,
  authorize("admin"),
  deleteDriver
);

router.get(
  "/customers",
  protect,
  authorize("admin"),
  getAllCustomers
);

module.exports = router;
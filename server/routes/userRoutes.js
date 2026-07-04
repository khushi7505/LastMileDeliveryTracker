const express = require("express");
const router = express.Router();

const { getAgents } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.get(
  "/agents",
  protect,
  authorize("admin"),
  getAgents
);

module.exports = router;
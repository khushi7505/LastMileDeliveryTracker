const Delivery = require("../models/Delivery");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {
  try {
    const totalDeliveries = await Delivery.countDocuments();

    const pending = await Delivery.countDocuments({
      status: "Pending",
    });

    const assigned = await Delivery.countDocuments({
      status: "Assigned",
    });

    const pickedUp = await Delivery.countDocuments({
      status: "Picked Up",
    });

    const inTransit = await Delivery.countDocuments({
      status: "In Transit",
    });

    const delivered = await Delivery.countDocuments({
      status: "Delivered",
    });

    const totalAgents = await User.countDocuments({
      role: "agent",
    });

    const availableAgents = await User.countDocuments({
      role: "agent",
      available: true,
    });

    const busyAgents = totalAgents - availableAgents;

    const recentDeliveries = await Delivery.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalDeliveries,
      pending,
      assigned,
      pickedUp,
      inTransit,
      delivered,

      totalAgents,
      availableAgents,
      busyAgents,

      recentDeliveries,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getDashboardStats,
};
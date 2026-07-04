const User = require("../models/User");

const getAgents = async (req, res) => {
  try {
    const agents = await User.find({ role: "agent" });

    res.status(200).json({
      agents,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAgents,
};
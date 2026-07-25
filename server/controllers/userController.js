const User = require("../models/User");


// Get all agents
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

// Driver statistics
const getDriverStats = async (req, res) => {
  try {
    const totalDrivers = await User.countDocuments({
      role: "agent",
    });

    const availableDrivers = await User.countDocuments({
      role: "agent",
      available: true,
    });

    const busyDrivers = totalDrivers - availableDrivers;

    const recentDrivers = await User.find({
      role: "agent",
    })
      .select("name email available")
      .limit(5)
      .sort({ createdAt: -1 });

    res.status(200).json({
      totalDrivers,
      availableDrivers,
      busyDrivers,
      recentDrivers,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getAllDrivers = async (req, res) => {
  try {
    const drivers = await User.find({ role: "agent" }).select("-password");

    res.status(200).json(drivers);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching drivers",
      error: error.message,
    });
  }
};


const bcrypt = require("bcryptjs");

const createDriver = async (req, res) => {
  try {
    const { name, email, password, phone, zone } = req.body;

    const existingDriver = await User.findOne({ email });

    if (existingDriver) {
      return res.status(400).json({
        message: "Driver already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const driver = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      zone,
      role: "agent",
      available: true,
    });

    res.status(201).json({
      message: "Driver created successfully",
      driver,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateDriver = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, email, phone, zone, available } = req.body;

    const driver = await User.findById(id);

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    driver.name = name;
    driver.email = email;
    driver.phone = phone;
    driver.zone = zone;
    driver.available = available;

    await driver.save();

    res.status(200).json({
      message: "Driver updated successfully",
      driver,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteDriver = async (req, res) => {
  try {
    const { id } = req.params;

    const driver = await User.findById(id);

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      message: "Driver deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllCustomers = async (req, res) => {
  try {
    const customers = await User.find({
      role: "customer",
    }).select("-password");

    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching customers",
      error: error.message,
    });
  }
};
module.exports = {
  getAgents,
  getDriverStats,
    getAllDrivers,
createDriver,
  updateDriver,
   deleteDriver,
   getAllCustomers,
};

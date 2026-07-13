const Delivery = require("../models/Delivery");

// Create Delivery
const createDelivery = async (req, res) => {
  try {
    const trackingId =
      "TRK" + Math.floor(100000 + Math.random() * 900000);

    const delivery = await Delivery.create({
      trackingId,
      customerName: req.body.customerName,
      customerPhone: req.body.customerPhone,
      pickupAddress: req.body.pickupAddress,
      deliveryAddress: req.body.deliveryAddress,
    });

    res.status(201).json({
      message: "Delivery Created Successfully",
      delivery,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Deliveries
const getAllDeliveries = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    let filter = {};

    // Filter by status
    if (req.query.status) {
      filter.status = req.query.status;
    }

    // Search by customer name
    if (req.query.customerName) {
      filter.customerName = {
        $regex: req.query.customerName,
        $options: "i",
      };
    }

    const total = await Delivery.countDocuments(filter);

    const deliveries = await Delivery.find(filter)
      .populate("assignedDriver", "name email phone")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      deliveries,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Delivery by ID
const getDeliveryById = async (req, res) => {
  try {
    const delivery = await Delivery.findById(req.params.id).populate(
      "assignedDriver",
      "name email phone"
    );

    if (!delivery) {
      return res.status(404).json({
        message: "Delivery not found",
      });
    }

    res.status(200).json(delivery);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Delivery
const updateDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!delivery) {
      return res.status(404).json({
        message: "Delivery not found",
      });
    }

    res.status(200).json({
      message: "Delivery Updated Successfully",
      delivery,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Delivery
const deleteDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.findByIdAndDelete(req.params.id);

    if (!delivery) {
      return res.status(404).json({
        message: "Delivery not found",
      });
    }

    res.status(200).json({
      message: "Delivery Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Assign Driver
const assignDriver = async (req, res) => {
  try {
    const { driverId } = req.body;

    const delivery = await Delivery.findById(req.params.id);

    if (!delivery) {
      return res.status(404).json({
        message: "Delivery not found",
      });
    }

    delivery.assignedDriver = driverId;
    delivery.status = "Assigned";

    await delivery.save();

    res.status(200).json({
      message: "Driver Assigned Successfully",
      delivery,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Delivery Status
const updateDeliveryStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = [
      "Pending",
      "Assigned",
      "Picked Up",
      "In Transit",
      "Delivered",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid Status",
      });
    }

    const delivery = await Delivery.findById(req.params.id);

    if (!delivery) {
      return res.status(404).json({
        message: "Delivery not found",
      });
    }

    delivery.status = status;

    await delivery.save();

    res.status(200).json({
      message: "Delivery Status Updated Successfully",
      delivery,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Deliveries by Driver
const getDriverDeliveries = async (req, res) => {
  try {
    const deliveries = await Delivery.find({
      assignedDriver: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: deliveries.length,
      deliveries,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const trackDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.findOne({
      trackingId: req.params.trackingId,
    }).populate("assignedDriver", "name");

    if (!delivery) {
      return res.status(404).json({
        message: "Tracking ID not found",
      });
    }

    res.status(200).json(delivery);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createDelivery,
  getAllDeliveries,
  getDeliveryById,
  trackDelivery,  
  updateDelivery,
  deleteDelivery,
  assignDriver,
  updateDeliveryStatus,
  getDriverDeliveries,
};
const mongoose = require("mongoose");

const deliverySchema = new mongoose.Schema(
  {
    trackingId: {
      type: String,
      required: true,
      unique: true,
    },

    customerName: {
      type: String,
      required: true,
    },

    customerPhone: {
      type: String,
      required: true,
    },

    pickupAddress: {
      type: String,
      required: true,
    },

    deliveryAddress: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Assigned",
        "Picked Up",
        "In Transit",
        "Delivered",
      ],
      default: "Pending",
    },

    assignedDriver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

deliverySchema.pre("save", function (next) {
  if (!this.trackingId) {
    this.trackingId =
      "TRK-" +
      Date.now().toString().slice(-6) +
      Math.floor(Math.random() * 1000);
  }
  next();
});

module.exports = mongoose.model("Delivery", deliverySchema);
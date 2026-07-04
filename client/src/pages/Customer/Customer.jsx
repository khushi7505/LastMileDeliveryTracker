import { useState } from "react";
import api from "../../services/api";

function Customer() {
  const [trackingId, setTrackingId] = useState("");
  const [delivery, setDelivery] = useState(null);
  const [error, setError] = useState("");

  const trackDelivery = async () => {
    if (!trackingId.trim()) {
      setError("Please enter a Tracking ID");
      setDelivery(null);
      return;
    }

    try {
      const res = await api.get(`/deliveries/track/${trackingId}`);

      setDelivery(res.data);
      setError("");
    } catch (err) {
      setDelivery(null);
      setError("Tracking ID not found");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-500";
      case "Assigned":
        return "bg-blue-500";
      case "Picked Up":
        return "bg-indigo-500";
      case "In Transit":
        return "bg-purple-500";
      case "Delivered":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Last Mile Delivery Tracker
        </h1>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter Tracking ID"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            className="flex-1 border rounded-lg p-3"
          />

          <button
            onClick={trackDelivery}
            className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700"
          >
            Track
          </button>
        </div>

        {error && (
          <p className="text-red-500 mt-4 text-center">
            {error}
          </p>
        )}

        {delivery && (
          <div className="mt-8 border rounded-xl p-6 bg-gray-50">

            <h2 className="text-2xl font-bold mb-4">
              Delivery Details
            </h2>

            <div className="space-y-3">

              <p>
                <strong>Tracking ID:</strong> {delivery.trackingId}
              </p>

              <p>
                <strong>Customer:</strong> {delivery.customerName}
              </p>

              <p>
                <strong>Phone:</strong> {delivery.customerPhone}
              </p>

              <p>
                <strong>Pickup Address:</strong> {delivery.pickupAddress}
              </p>

              <p>
                <strong>Delivery Address:</strong> {delivery.deliveryAddress}
              </p>

              <p>
                <strong>Driver:</strong>{" "}
                {delivery.assignedDriver
                  ? delivery.assignedDriver.name
                  : "Not Assigned"}
              </p>

              <div className="flex items-center gap-3">
                <strong>Status:</strong>

                <span
                  className={`text-white px-4 py-1 rounded-full ${getStatusColor(
                    delivery.status
                  )}`}
                >
                  {delivery.status}
                </span>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Customer;
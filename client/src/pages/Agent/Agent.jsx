import { useEffect, useState } from "react";
import api from "../../services/api";

function Agent() {
  const [deliveries, setDeliveries] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchDeliveries();
  }, []);

  const fetchDeliveries = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get(
        `/deliveries/driver/${user._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDeliveries(res.data.deliveries);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await api.patch(
        `/deliveries/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchDeliveries();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Agent Dashboard
      </h1>

      {deliveries.length === 0 ? (
        <p>No deliveries assigned.</p>
      ) : (
        deliveries.map((delivery) => (
          <div
            key={delivery._id}
            className="bg-white shadow rounded-lg p-6 mb-6"
          >
            <h2 className="text-xl font-bold">
              {delivery.trackingId}
            </h2>

            <p>
              <strong>Customer:</strong>{" "}
              {delivery.customerName}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {delivery.customerPhone}
            </p>

            <p>
              <strong>Pickup:</strong>{" "}
              {delivery.pickupAddress}
            </p>

            <p>
              <strong>Delivery:</strong>{" "}
              {delivery.deliveryAddress}
            </p>

            <p className="mt-2">
              <strong>Status:</strong>{" "}
              {delivery.status}
            </p>

            <select
              className="border rounded p-2 mt-4"
              value={delivery.status}
              onChange={(e) =>
                updateStatus(delivery._id, e.target.value)
              }
            >
              <option>Assigned</option>
              <option>Picked Up</option>
              <option>In Transit</option>
              <option>Delivered</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default Agent;
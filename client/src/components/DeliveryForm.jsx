import { useState } from "react";
import api from "../services/api";

function DeliveryForm({ onDeliveryCreated }) {
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    pickupAddress: "",
    deliveryAddress: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.post("/deliveries", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Delivery Created Successfully");

      setFormData({
        customerName: "",
        customerPhone: "",
        pickupAddress: "",
        deliveryAddress: "",
      });

      onDeliveryCreated();
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-lg p-6 mb-8"
    >
      <h2 className="text-2xl font-bold mb-6">
        Create Delivery
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <input
          className="border p-3 rounded"
          placeholder="Customer Name"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
        />

        <input
          className="border p-3 rounded"
          placeholder="Customer Phone"
          name="customerPhone"
          value={formData.customerPhone}
          onChange={handleChange}
        />

        <input
          className="border p-3 rounded"
          placeholder="Pickup Address"
          name="pickupAddress"
          value={formData.pickupAddress}
          onChange={handleChange}
        />

        <input
          className="border p-3 rounded"
          placeholder="Delivery Address"
          name="deliveryAddress"
          value={formData.deliveryAddress}
          onChange={handleChange}
        />

      </div>

      <button
        className="mt-5 bg-blue-600 text-white px-6 py-3 rounded"
      >
        Create Delivery
      </button>
    </form>
  );
}

export default DeliveryForm;
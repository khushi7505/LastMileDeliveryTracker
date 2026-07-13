import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

function DeliveryForm({ onDeliveryCreated }) {
  const [loading, setLoading] = useState(false);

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

    const data = {
      customerName: formData.customerName.trim(),
      customerPhone: formData.customerPhone.trim(),
      pickupAddress: formData.pickupAddress.trim(),
      deliveryAddress: formData.deliveryAddress.trim(),
    };

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await api.post("/deliveries", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Delivery created successfully!");

      setFormData({
        customerName: "",
        customerPhone: "",
        pickupAddress: "",
        deliveryAddress: "",
      });

      if (onDeliveryCreated) {
        onDeliveryCreated();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create delivery"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Create New Delivery
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <input
            type="text"
            name="customerName"
            placeholder="Customer Name"
            value={formData.customerName}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="tel"
            name="customerPhone"
            placeholder="Customer Phone"
            value={formData.customerPhone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            maxLength={10}
            required
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="text"
            name="pickupAddress"
            placeholder="Pickup Address"
            value={formData.pickupAddress}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="text"
            name="deliveryAddress"
            placeholder="Delivery Address"
            value={formData.deliveryAddress}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        <button
          type="submit"
          disabled={loading}
          className={`mt-6 w-full md:w-auto px-8 py-3 rounded-lg text-white font-semibold transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Creating Delivery..." : "Create Delivery"}
        </button>
      </form>
    </div>
  );
}

export default DeliveryForm;
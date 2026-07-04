import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function EditDelivery() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    pickupAddress: "",
    deliveryAddress: "",
    status: "",
  });

  useEffect(() => {
    fetchDelivery();
  }, []);

  const fetchDelivery = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get(`/deliveries/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFormData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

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

      await api.put(`/deliveries/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Delivery Updated Successfully");

      navigate("/deliveries");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded p-6">
      <h1 className="text-2xl font-bold mb-6">
        Edit Delivery
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          className="w-full border p-3 rounded"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
        />

        <input
          className="w-full border p-3 rounded"
          name="customerPhone"
          value={formData.customerPhone}
          onChange={handleChange}
        />

        <input
          className="w-full border p-3 rounded"
          name="pickupAddress"
          value={formData.pickupAddress}
          onChange={handleChange}
        />

        <input
          className="w-full border p-3 rounded"
          name="deliveryAddress"
          value={formData.deliveryAddress}
          onChange={handleChange}
        />

        <select
          className="w-full border p-3 rounded"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option>Pending</option>
          <option>Assigned</option>
          <option>Picked Up</option>
          <option>In Transit</option>
          <option>Delivered</option>
        </select>

        <button className="bg-blue-600 text-white px-6 py-3 rounded">
          Update Delivery
        </button>

      </form>
    </div>
  );
}

export default EditDelivery;
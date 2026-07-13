import { useEffect, useState } from "react";
import api from "../../services/api";
import { FaUserTie } from "react-icons/fa";

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedDriverId, setSelectedDriverId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    zone: "",
  });

  useEffect(() => {
    fetchDrivers();
  }, []);

  // ===========================
  // Fetch Drivers
  // ===========================
  const fetchDrivers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/users/drivers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDrivers(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  // Handle Input
  // ===========================
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ===========================
  // Add Driver
  // ===========================
  const handleAddDriver = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.post("/users/drivers", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Driver Added Successfully");

      closeModal();

      fetchDrivers();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to add driver"
      );
    }
  };

  // ===========================
  // Open Edit Modal
  // ===========================
  const handleEditClick = (driver) => {
    setIsEdit(true);
    setSelectedDriverId(driver._id);

    setFormData({
      name: driver.name,
      email: driver.email,
      password: "",
      phone: driver.phone,
      zone: driver.zone,
    });

    setShowModal(true);
  };

  // ===========================
  // Update Driver
  // ===========================
  const handleUpdateDriver = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/users/drivers/${selectedDriverId}`,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          zone: formData.zone,
          available: true,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Driver Updated Successfully");

      closeModal();

      fetchDrivers();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to update driver"
      );
    }
  };

  const handleDeleteDriver = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this driver?"
  );

  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem("token");

    await api.delete(`/users/drivers/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("Driver Deleted Successfully");

    fetchDrivers();
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      "Failed to delete driver"
    );
  }
};

  // ===========================
  // Close Modal
  // ===========================
  const closeModal = () => {
    setShowModal(false);
    setIsEdit(false);
    setSelectedDriverId(null);

    setFormData({
      name: "",
      email: "",
      password: "",
      phone: "",
      zone: "",
    });
  };

  if (loading) {
    return (
      <h2 className="text-2xl text-center mt-10">
        Loading Drivers...
      </h2>
    );
  }

  return (
    <div>
      {/* Heading */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Drivers Management
        </h1>

        <button
          onClick={() => {
            setIsEdit(false);
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add Driver
        </button>
      </div>

      {/* Drivers Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">Driver</th>
              <th className="text-left">Email</th>
              <th className="text-left">Phone</th>
              <th className="text-left">Zone</th>
              <th className="text-center">Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {drivers.length > 0 ? (
              drivers.map((driver) => (
                <tr
                  key={driver._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-4 flex items-center gap-3">
                    <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                      <FaUserTie />
                    </div>

                    <span className="font-semibold">
                      {driver.name}
                    </span>
                  </td>

                  <td>{driver.email}</td>

                  <td>{driver.phone}</td>

                  <td>{driver.zone || "N/A"}</td>

                  <td className="text-center">
                    {driver.available ? (
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        Available
                      </span>
                    ) : (
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                        Busy
                      </span>
                    )}
                  </td>

                  <td className="text-center">
  <div className="flex justify-center gap-2">

    <button
      onClick={() => handleEditClick(driver)}
      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
    >
      Edit
    </button>

    <button
      onClick={() => handleDeleteDriver(driver._id)}
      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
    >
      Delete
    </button>

  </div>
</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center p-6"
                >
                  No Drivers Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl w-[450px] p-6">

            <h2 className="text-2xl font-bold mb-5">
              {isEdit ? "Edit Driver" : "Add Driver"}
            </h2>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full border p-2 rounded mb-3"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full border p-2 rounded mb-3"
            />

            {!isEdit && (
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full border p-2 rounded mb-3"
              />
            )}

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full border p-2 rounded mb-3"
            />

            <input
              type="text"
              name="zone"
              placeholder="Zone"
              value={formData.zone}
              onChange={handleInputChange}
              className="w-full border p-2 rounded mb-5"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="bg-gray-400 text-white px-5 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={
                  isEdit
                    ? handleUpdateDriver
                    : handleAddDriver
                }
                className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
              >
                {isEdit ? "Update Driver" : "Add Driver"}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Drivers;
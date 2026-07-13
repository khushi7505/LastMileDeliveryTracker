import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import DeliveryForm from "../../components/DeliveryForm";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import Loader from "../../components/Loader";

function Deliveries() {
  const [deliveries, setDeliveries] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const deliveriesPerPage = 5;

  useEffect(() => {
    fetchDeliveries();
    fetchAgents();
  }, []);

  // Fetch Deliveries
  const fetchDeliveries = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await api.get("/deliveries", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDeliveries(res.data.deliveries);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch deliveries"
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch Agents
  const fetchAgents = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/users/agents", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAgents(res.data.agents);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch agents"
      );
    }
  };

  // Delete Delivery
  const deleteDelivery = async (id) => {
  const result = await Swal.fire({
    title: "Delete Delivery?",
    text: "This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#2563eb",
    confirmButtonText: "Delete",
    cancelButtonText: "Cancel",
  });

  if (!result.isConfirmed) return;

  try {
    const token = localStorage.getItem("token");

    await api.delete(`/deliveries/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    toast.success("Delivery deleted successfully");

    fetchDeliveries();
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
        "Failed to delete delivery"
    );
  }
};


  // Assign Driver
  const assignDriver = async (deliveryId, driverId) => {
    if (!driverId) return;

    try {
      const token = localStorage.getItem("token");

      await api.patch(
        `/deliveries/${deliveryId}/assign-driver`,
        { driverId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Driver assigned successfully");

      fetchDeliveries();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to assign driver"
      );
    }
  };

  // Search + Filter
  const filteredDeliveries = deliveries.filter((delivery) => {
    const matchesSearch =
      delivery.customerName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      delivery.trackingId
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      delivery.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Pagination
  const indexOfLast = currentPage * deliveriesPerPage;
  const indexOfFirst = indexOfLast - deliveriesPerPage;

  const currentDeliveries = filteredDeliveries.slice(
    indexOfFirst,
    indexOfLast
  );

  const totalPages = Math.ceil(
    filteredDeliveries.length / deliveriesPerPage
  );

  return (
    <div className="p-6">

      <DeliveryForm onDeliveryCreated={fetchDeliveries} />

      <h1 className="text-3xl font-bold mb-6">
        Delivery Management
      </h1>

      {/* Search & Filter */}

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">

        <input
          type="text"
          placeholder="Search customer or tracking id..."
          className="border rounded-lg p-3 w-full md:w-80"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="border rounded-lg p-3"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option>All</option>
          <option>Pending</option>
          <option>Assigned</option>
          <option>Picked Up</option>
          <option>In Transit</option>
          <option>Delivered</option>
        </select>

      </div>

     <div className="bg-white rounded-xl shadow overflow-x-auto">

  {loading ? (

    <Loader />

  ) : (

    <table className="w-full">

      <thead className="bg-gray-100">
        <tr>
          <th className="p-4 text-left">Tracking ID</th>
          <th className="text-left">Customer</th>
          <th className="text-left">Phone</th>
          <th className="text-left">Status</th>
          <th className="text-left">Driver</th>
          <th className="text-left">Assign Driver</th>
          <th className="text-left">Actions</th>
        </tr>
      </thead>

      <tbody>

        {currentDeliveries.length === 0 ? (

          <tr>
            <td
              colSpan="7"
              className="text-center py-8"
            >
              No deliveries found.
            </td>
          </tr>

        ) : (

          currentDeliveries.map((delivery) => (

            <tr
              key={delivery._id}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-4">
                {delivery.trackingId}
              </td>

              <td>{delivery.customerName}</td>

              <td>{delivery.customerPhone}</td>

              <td>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                    delivery.status === "Pending"
                      ? "bg-yellow-500"
                      : delivery.status === "Assigned"
                      ? "bg-blue-500"
                      : delivery.status === "Picked Up"
                      ? "bg-indigo-500"
                      : delivery.status === "In Transit"
                      ? "bg-purple-500"
                      : "bg-green-600"
                  }`}
                >
                  {delivery.status}
                </span>
              </td>

              <td>
                {delivery.assignedDriver
                  ? delivery.assignedDriver.name
                  : "Not Assigned"}
              </td>

              <td>
                <select
                  className="border rounded-lg p-2"
                  defaultValue=""
                  onChange={(e) =>
                    assignDriver(
                      delivery._id,
                      e.target.value
                    )
                  }
                >
                  <option value="">
                    Select Driver
                  </option>

                  {agents.map((agent) => (
                    <option
                      key={agent._id}
                      value={agent._id}
                    >
                      {agent.name}
                    </option>
                  ))}
                </select>
              </td>

              <td className="space-x-2">
                <Link
                  to={`/deliveries/edit/${delivery._id}`}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() => deleteDelivery(delivery._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>

          ))

        )}

      </tbody>

    </table>

  )}

</div>



      {/* Pagination */}

      <div className="flex justify-center mt-6 gap-2">

        <button
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage(currentPage - 1)
          }
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span className="px-4 py-2 font-semibold">
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() =>
            setCurrentPage(currentPage + 1)
          }
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default Deliveries;
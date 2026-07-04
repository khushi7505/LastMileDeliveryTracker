import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import DeliveryForm from "../../components/DeliveryForm";
import { toast } from "react-toastify";


function Deliveries() {
  const navigate = useNavigate();

  const [deliveries, setDeliveries] = useState([]);
  const [agents, setAgents] = useState([]);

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
      const token = localStorage.getItem("token");

      const res = await api.get("/deliveries", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDeliveries(res.data.deliveries);
    } catch (error) {
      console.error(error);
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
      console.error(error);
    }
  };

  // Delete Delivery
  const deleteDelivery = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this delivery?"
  );

  if (!confirmed) return;

  try {
    const token = localStorage.getItem("token");

    await api.delete(`/deliveries/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    toast.success("Delivery deleted successfully!");

    fetchDeliveries();
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to delete delivery"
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

      fetchDeliveries();
    } catch (error) {
      console.error(error);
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
        Deliveries
      </h1>

      {/* Search & Filter */}

      <div className="flex justify-between items-center mb-6">

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded p-2 w-80"
        />

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded p-2"
        >
          <option>All</option>
          <option>Pending</option>
          <option>Assigned</option>
          <option>Picked Up</option>
          <option>In Transit</option>
          <option>Delivered</option>
        </select>

      </div>

      {/* Table */}

      <div className="overflow-x-auto bg-white rounded shadow">

        <table className="w-full">

          <thead className="bg-gray-200">

            <tr>
              <th className="p-3">Tracking</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Driver</th>
              <th>Assign</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {currentDeliveries.length === 0 ? (

              <tr>
                <td
                  colSpan="7"
                  className="text-center p-6"
                >
                  No deliveries found
                </td>
              </tr>

            ) : (

              currentDeliveries.map((delivery) => (

                <tr
                  key={delivery._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3">
                    {delivery.trackingId}
                  </td>

                  <td>{delivery.customerName}</td>

                  <td>{delivery.customerPhone}</td>

                  <td>

                    <span
                      className={`px-3 py-1 rounded text-white
                      ${
                        delivery.status === "Delivered"
                          ? "bg-green-500"
                          : delivery.status === "Pending"
                          ? "bg-yellow-500"
                          : delivery.status === "Assigned"
                          ? "bg-blue-500"
                          : "bg-purple-500"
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
                      defaultValue=""
                      className="border rounded p-2"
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

                    <button
                      onClick={() =>
                        navigate(
                          `/deliveries/edit/${delivery._id}`
                        )
                      }
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deleteDelivery(delivery._id)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      {/* Pagination */}

      <div className="flex justify-between items-center mt-6">

        <p>
          Showing{" "}
          {filteredDeliveries.length === 0
            ? 0
            : indexOfFirst + 1}
          -
          {Math.min(
            indexOfLast,
            filteredDeliveries.length
          )}
          {" "}of{" "}
          {filteredDeliveries.length}
        </p>

        <div className="flex gap-2">

          <button
            onClick={() =>
              setCurrentPage((prev) =>
                Math.max(prev - 1, 1)
              )
            }
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
          >
            Previous
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => (

              <button
                key={index}
                onClick={() =>
                  setCurrentPage(index + 1)
                }
                className={`px-4 py-2 rounded ${
                  currentPage === index + 1
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                {index + 1}
              </button>

            )
          )}

          <button
            onClick={() =>
              setCurrentPage((prev) =>
                Math.min(prev + 1, totalPages)
              )
            }
            disabled={
              currentPage === totalPages ||
              totalPages === 0
            }
            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}

export default Deliveries;
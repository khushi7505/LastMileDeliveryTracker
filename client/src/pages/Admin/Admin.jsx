import { useEffect, useState } from "react";
import StatCard from "../../components/StatCard";
import DeliveryChart from "../../components/DeliveryChart";
import api from "../../services/api";

import {
  FaBox,
  FaClock,
  FaTruck,
  FaCheckCircle,
} from "react-icons/fa";

function Admin() {
  const [stats, setStats] = useState({
    totalDeliveries: 0,
    pending: 0,
    assigned: 0,
    pickedUp: 0,
    inTransit: 0,
    delivered: 0,
  });

  const [recentDeliveries, setRecentDeliveries] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const dashboardRes = await api.get("/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(dashboardRes.data);

      const deliveryRes = await api.get("/deliveries", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setRecentDeliveries(
        deliveryRes.data.deliveries.slice(0, 5)
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <StatCard
          title="Total Deliveries"
          value={stats.totalDeliveries}
          icon={<FaBox />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Pending"
          value={stats.pending}
          icon={<FaClock />}
          color="bg-yellow-100 text-yellow-600"
        />

        <StatCard
          title="In Transit"
          value={stats.inTransit}
          icon={<FaTruck />}
          color="bg-purple-100 text-purple-600"
        />

        <StatCard
          title="Delivered"
          value={stats.delivered}
          icon={<FaCheckCircle />}
          color="bg-green-100 text-green-600"
        />

      </div>

      {/* Pie Chart */}
      <DeliveryChart stats={stats} />

      {/* Recent Deliveries */}
      <div className="bg-white rounded-xl shadow-md mt-8 p-6">

        <h2 className="text-xl font-bold mb-4">
          Recent Deliveries
        </h2>

        <table className="w-full">
          <thead className="border-b">
            <tr>
              <th className="text-left py-2">Tracking ID</th>
              <th className="text-left py-2">Customer</th>
              <th className="text-left py-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {recentDeliveries.length > 0 ? (
              recentDeliveries.map((delivery) => (
                <tr key={delivery._id} className="border-b">
                  <td className="py-2">{delivery.trackingId}</td>
                  <td>{delivery.customerName}</td>
                  <td>{delivery.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="3"
                  className="text-center py-4"
                >
                  No deliveries found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>
    </>
  );
}

export default Admin;
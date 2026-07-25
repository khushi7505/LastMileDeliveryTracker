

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

  const [driverStats, setDriverStats] = useState({
  totalDrivers: 0,
  availableDrivers: 0,
  busyDrivers: 0,
  recentDrivers: [],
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
      setRecentDeliveries(dashboardRes.data.recentDeliveries || []);
      
     const driverRes = await api.get("/users/driver-stats", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

setDriverStats(driverRes.data);



    } catch (error) {
      console.error(error);
    }
  };

  return (
  <>
    {/* Header */}
    <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 rounded-2xl shadow-lg p-8 mb-8 text-white">

  <h1 className="text-4xl font-bold">
    Welcome Back, Admin 👋
  </h1>

  <p className="mt-2 text-blue-100 text-lg">
    Monitor deliveries, drivers, and operations from one place.
  </p>

</div>

    {/* Statistics */}
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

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

    {/* Chart + Summary */}
    <div className="grid lg:grid-cols-3 gap-6 mt-8">

      <div className="lg:col-span-2">
        <DeliveryChart stats={stats} />
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">

        <h2 className="text-xl font-bold mb-6">
          Delivery Summary
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span>Total Deliveries</span>
            <strong>{stats.totalDeliveries}</strong>
          </div>

          <div className="flex justify-between">
            <span>Pending</span>
            <strong className="text-yellow-600">
              {stats.pending}
            </strong>
          </div>

          <div className="flex justify-between">
            <span>Assigned</span>
            <strong className="text-blue-600">
              {stats.assigned}
            </strong>
          </div>

          <div className="flex justify-between">
            <span>Picked Up</span>
            <strong className="text-indigo-600">
              {stats.pickedUp}
            </strong>
          </div>

          <div className="flex justify-between">
            <span>In Transit</span>
            <strong className="text-purple-600">
              {stats.inTransit}
            </strong>
          </div>

          <div className="flex justify-between">
            <span>Delivered</span>
            <strong className="text-green-600">
              {stats.delivered}
            </strong>
          </div>

        </div>

      </div>

    </div>

    {/* Recent Deliveries */}
    <div className="bg-white rounded-xl shadow-md mt-8 p-6">

      <h2 className="text-xl font-bold mb-6">
        Recent Deliveries
      </h2>

      <table className="w-full">

        <thead className="border-b bg-gray-50">

          <tr>
            <th className="text-left p-3">
              Tracking ID
            </th>

            <th className="text-left p-3">
              Customer
            </th>

            <th className="text-left p-3">
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {recentDeliveries.length > 0 ? (

            recentDeliveries.map((delivery) => (

              <tr
                key={delivery._id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-3">
                  {delivery.trackingId}
                </td>

                <td>{delivery.customerName}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold text-white
                    ${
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

              </tr>

            ))

          ) : (

            <tr>

              <td
                colSpan="3"
                className="text-center p-5"
              >
                No deliveries found.
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  </>
);
}

export default Admin ;


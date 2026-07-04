import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function DeliveryChart({ stats }) {
  const data = [
    { name: "Pending", value: stats.pending },
    { name: "Assigned", value: stats.assigned },
    { name: "Picked Up", value: stats.pickedUp },
    { name: "In Transit", value: stats.inTransit },
    { name: "Delivered", value: stats.delivered },
  ];

  const COLORS = [
    "#FACC15",
    "#3B82F6",
    "#8B5CF6",
    "#EC4899",
    "#22C55E",
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-8">
      <h2 className="text-xl font-bold mb-4">
        Delivery Status Overview
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={110}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DeliveryChart;
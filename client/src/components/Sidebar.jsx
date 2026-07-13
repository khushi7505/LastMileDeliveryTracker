import { Link } from "react-router-dom";
import {
  FaChartBar,
  FaBox,
  FaUsers,
  FaUserTie,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen">
      <div className="text-2xl font-bold p-6 border-b border-gray-700">
        Admin Panel
      </div>

      <nav className="mt-6">
        <Link
          to="/admin"
          className="flex items-center gap-3 px-6 py-3 hover:bg-blue-600"
        >
          <FaChartBar />
          Dashboard
        </Link>

        <Link
          to="/deliveries"
          className="flex items-center gap-3 px-6 py-3 hover:bg-blue-600"
        >
          <FaBox />
          Deliveries
        </Link>

        <Link
          to="/drivers"
          className="flex items-center gap-3 px-6 py-3 hover:bg-blue-600"
        >
          <FaUserTie />
          Drivers
        </Link>

        <Link
          to="/customers"
          className="flex items-center gap-3 px-6 py-3 hover:bg-blue-600"
        >
          <FaUsers />
          Customers
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;
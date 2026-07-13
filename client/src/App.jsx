import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

import Admin from "./pages/Admin/Admin";
import Deliveries from "./pages/Admin/Deliveries";

import Agent from "./pages/Agent/Agent";
import Customer from "./pages/Customer/Customer";

import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import EditDelivery from "./pages/Admin/EditDelivery";
import Drivers from "./pages/Admin/Drivers";
import Customers from "./pages/Admin/Customers";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route element={<AdminLayout />}>
  <Route
    path="/admin"
    element={
      <ProtectedRoute allowedRoles={["admin"]}>
        <Admin />
      </ProtectedRoute>
    }
  />

  

  <Route
    path="/deliveries"
    element={
      <ProtectedRoute allowedRoles={["admin"]}>
        <Deliveries />
      </ProtectedRoute>
    }
  />

  <Route
  path="/drivers"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <Drivers />
    </ProtectedRoute>
  }
/>
 <Route
  path="/customers"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <Customers />
    </ProtectedRoute>
  }
/>

  <Route
    path="/deliveries/edit/:id"
    element={
      <ProtectedRoute allowedRoles={["admin"]}>
        <EditDelivery />
      </ProtectedRoute>
    }
  />
</Route>

        {/* Agent Route */}
        <Route
          path="/agent"
          element={
            <ProtectedRoute allowedRoles={["agent"]}>
              <Agent />
            </ProtectedRoute>
          }
        />

        {/* Customer Route */}
        <Route path="/track" element={<Customer />} />
      </Routes>

      
    </BrowserRouter>
  );
}

export default App;
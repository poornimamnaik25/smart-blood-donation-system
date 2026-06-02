import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import HomeDashboard from "./pages/HomeDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import MLDashboard from "./pages/MLDashboard";
import DonorDashboard from "./pages/DonorDashboard";
import HospitalDashboard from "./pages/HospitalDashboard";
import EmergencyDashboard from "./pages/EmergencyDashboard";

import MapDashboard from "./pages/MapDashboard";

import AddDonor from "./pages/AddDonor";
import AddBloodRequest from "./pages/AddBloodRequest";
import AddEmergencyRequest from "./pages/AddEmergencyRequest";

import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Dashboards */}

        <Route
          path="/dashboard"
          element={<HomeDashboard />}
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/ml"
          element={<MLDashboard />}
        />

        <Route
          path="/donors"
          element={<DonorDashboard />}
        />

        <Route
          path="/hospital"
          element={<HospitalDashboard />}
        />

        <Route
          path="/emergency"
          element={<EmergencyDashboard />}
        />

        {/* Map */}

        <Route
          path="/map"
          element={<MapDashboard />}
        />

        {/* Forms */}

        <Route
          path="/add-donor"
          element={<AddDonor />}
        />

        <Route
          path="/blood-request"
          element={<AddBloodRequest />}
        />

        <Route
          path="/emergency-request"
          element={<AddEmergencyRequest />}
        />

      

      </Routes>
    </BrowserRouter>
  );
}

export default App;
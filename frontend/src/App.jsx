// This is the main App component
// It will control all pages in your app
import ProtectedRoute from "./components/ProtectedRoute";
import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Citizen from "./pages/Citizen";
import Builder from "./pages/Builder";
import Government from "./pages/Government";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Sidebar from "./components/Sidebar";

function App() {

  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-blue-100">

      {/* Hide sidebar on login & register page */}
      {location.pathname !== "/" &&
        location.pathname !== "/register" && <Sidebar />}

      <div
        className={
          location.pathname !== "/" &&
          location.pathname !== "/register"
            ? "ml-[256px] p-0 w-full"
            : "w-full"
        }
      >

        <Routes>

          <Route path="/" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/home" element={<Home />} />

          <Route
            path="/citizen"
            element={
              <ProtectedRoute allowedRole="citizen">
                <Citizen />
              </ProtectedRoute>
            }
          />

          <Route
            path="/builder"
            element={
              <ProtectedRoute allowedRole="builder">
                <Builder />
              </ProtectedRoute>
            }
          />

          <Route
            path="/government"
            element={
              <ProtectedRoute allowedRole="government">
                <Government />
              </ProtectedRoute>
            }
          />

        </Routes>

      </div>

    </div>
  );
}

export default App;

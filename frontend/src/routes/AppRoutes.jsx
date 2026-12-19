import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProtectedRoute from "../components/ProtecteRoute";

import Register from "../pages/Register";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import AllSubmissions from "../pages/AllSubmissions";
import CodeDetails from "../pages/CodeDetails";
import SubmitCode from "../pages/SubmitCode";
import MySubmissions from "../pages/MySubmission";
import MyReviews from "../pages/MyReviews";

function AppRoutes() {
  return (
    <>
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/codes" element={<AllSubmissions />} />
            <Route path="/codes/:id" element={<CodeDetails />} />
            <Route path="/submit-code" element={<SubmitCode />} />
            <Route path="/my-submissions" element={<MySubmissions />} />
            <Route path="/my-reviews" element={<MyReviews />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default AppRoutes;

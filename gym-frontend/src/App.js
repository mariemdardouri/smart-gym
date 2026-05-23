import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login           from "./pages/Login";
import RegisterMember  from "./pages/RegisterMember";
import RegisterTrainer from "./pages/RegisterTrainer";
import Dashboard       from "./pages/Dashboard";
import Members         from "./pages/Members";
import Trainers        from "./pages/Trainers";
import Subscriptions   from "./pages/Subscriptions";
import PendingTrainers from "./pages/PendingTrainers";
import ProtectedRoute     from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/"                  element={<Navigate to="/login" />} />
        <Route path="/login"             element={<Login />} />
        <Route path="/register-member"   element={<RegisterMember />} />
        <Route path="/register-trainer"  element={<RegisterTrainer />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        <Route path="/members" element={
          <RoleProtectedRoute allowedRoles={["ADMIN"]}>
            <Members />
          </RoleProtectedRoute>
        } />

        <Route path="/trainers" element={
          <RoleProtectedRoute allowedRoles={["ADMIN"]}>
            <Trainers />
          </RoleProtectedRoute>
        } />

        <Route path="/subscriptions" element={
          <RoleProtectedRoute roles={["ADMIN"]}><Subscriptions /></RoleProtectedRoute>
        } />

        <Route path="/pending-trainers" element={
          <RoleProtectedRoute roles={["ADMIN"]}><PendingTrainers /></RoleProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
import './App.css'
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Members from "./pages/Members";
import Renewals from "./pages/Renewals";
import Schedule from "./pages/Schedule";
import Scholarships from "./pages/Scholarships";
import Scores from "./pages/Scores";
import Tournaments from "./pages/Tournaments";

function App() {


  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="members" element={<Members />} />
          <Route path="renewals" element={<Renewals />} />
          <Route path="tournaments" element={<Tournaments />} />
          <Route path="scores" element={<Scores />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="scholarships" element={<Scholarships />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App

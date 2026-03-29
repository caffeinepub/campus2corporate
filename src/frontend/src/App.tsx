import { BrowserRouter, Route, Routes } from "react-router-dom";
import Nav from "./components/Nav";
import Admin from "./pages/Admin";
import Alerts from "./pages/Alerts";
import Campus from "./pages/Campus";
import Companies from "./pages/Companies";
import CompanyPrep from "./pages/CompanyPrep";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Journey from "./pages/Journey";
import Leaderboard from "./pages/Leaderboard";
import Login from "./pages/Login";
import Skills from "./pages/Skills";
import Staff from "./pages/Staff";

const isAuthenticated = () =>
  localStorage.getItem("c2c_authenticated") === "true";

export default function App() {
  if (!isAuthenticated()) {
    return (
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/prepare/:companyId" element={<CompanyPrep />} />
        <Route path="/campus" element={<Campus />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

import React from "react";
import { useAuth } from "../context/AuthContext.jsx";
import Aservice from "./Aservice";
import Aorder from "./Aorder";

function Admin() {
  const { logout } = useAuth();
  const handleLogout = () => {
    logout();
  }
  return (
    <>
    <div className="admin_title fs-1 ms-3 d-flex align-items-center justify-content-between">
      <span>Admin View</span>
      <button className="btn me-3" onClick={handleLogout}>Logout</button>
    </div>
    <div className="admin_service">
    <Aservice/>
    </div>
    <div className="admin_order">
    <Aorder />
    </div>
    </>
  );
}


export default Admin;
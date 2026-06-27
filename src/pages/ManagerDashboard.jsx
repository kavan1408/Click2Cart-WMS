import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Welcome from "../components/Welcome";
import DashboardCard from "../components/DashboardCard";
import DashboardSection from "../components/DashboardSection";
import InventoryTable from "../components/InventoryTable";

function ManagerDashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  const [search, setSearch] = useState("");

  const inventoryItems = [
    { name: "Barcode Scanner", category: "Warehouse Tool", stock: 12, status: "Low Stock" },
    { name: "Packing Boxes", category: "Packaging", stock: 300, status: "Available" },
    { name: "Forklift Battery", category: "Equipment", stock: 5, status: "Low Stock" },
    { name: "Safety Helmet", category: "Safety", stock: 80, status: "Available" }
  ];

  const filteredItems = inventoryItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase()) ||
    item.status.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    document.title = "Manager Dashboard";
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true" || role !== "Manager") {
      navigate("/");
    }
  }, [navigate, role]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="dashboard">
      <div className="top-bar">
        <div>
          <h1>📋 Manager Dashboard</h1>
          <Welcome name={username} />
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="cards">
        <DashboardCard value="35" title="Pending Requests" />
        <DashboardCard value="18" title="Today's Deliveries" />
        <DashboardCard value="6" title="Stock Alerts" />
        <DashboardCard value="92%" title="Warehouse Efficiency" />
      </div>

      <div className="search-section">
        <h2>🔍 Search Stock Items</h2>
        <input
          type="text"
          placeholder="Search stock items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <InventoryTable items={filteredItems} />
      </div>

      <div className="dashboard-content">
        {username && role && (
          <DashboardSection
            heading="🟢 Session Active"
            items={[
              `Logged in as ${username}`,
              `Role: ${role}`,
              "Session stored using localStorage"
            ]}
          />
        )}

        <DashboardSection
          heading="Today's Tasks"
          items={[
            "Review pending stock requests",
            "Verify today's deliveries",
            "Check low stock alerts",
            "Prepare warehouse status report"
          ]}
        />

        {role === "Manager" && (
          <DashboardSection
            heading="📌 Manager Controls"
            items={[
              "Approve material requests",
              "Assign tasks to employees",
              "Monitor warehouse capacity",
              "Review daily stock movement"
            ]}
          />
        )}
      </div>
    </div>
  );
}

export default ManagerDashboard;
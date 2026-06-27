import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Welcome from "../components/Welcome";
import DashboardCard from "../components/DashboardCard";
import DashboardSection from "../components/DashboardSection";
import InventoryTable from "../components/InventoryTable";

function AdminDashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  const [search, setSearch] = useState("");

  const inventoryItems = [
    { name: "Laptop", category: "Electronics", stock: 45, status: "Available" },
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
    document.title = "Admin Dashboard";
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true" || role !== "Admin") {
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
          <h1>📊 Admin Dashboard</h1>
          <Welcome name={username} />
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="cards">
        <DashboardCard value="1250" title="Total Inventory" />
        <DashboardCard value="45" title="Suppliers" />
        <DashboardCard value="18" title="Employees" />
        <DashboardCard value="12" title="Low Stock Items" />
      </div>

      <div className="search-section">
        <h2>🔍 Search Inventory</h2>
        <input
          type="text"
          placeholder="Search by item, category, or status..."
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
          heading="Recent Activities"
          items={[
            "New supplier registered",
            "Stock quantity updated",
            "Low stock alert generated",
            "Employee account verified"
          ]}
        />

        {role === "Admin" && (
          <DashboardSection
            heading="🔐 Admin Controls"
            items={[
              "Add or remove employees",
              "Manage user roles",
              "Configure warehouse settings",
              "Generate complete system reports"
            ]}
          />
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
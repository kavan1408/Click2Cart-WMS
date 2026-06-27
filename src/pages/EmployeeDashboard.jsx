import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Welcome from "../components/Welcome";
import DashboardCard from "../components/DashboardCard";
import DashboardSection from "../components/DashboardSection";
import InventoryTable from "../components/InventoryTable";

function EmployeeDashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  const [search, setSearch] = useState("");

  const assignedItems = [
    { name: "Packing Boxes", category: "Packaging", stock: 300, status: "Assigned" },
    { name: "Safety Helmet", category: "Safety", stock: 80, status: "Assigned" },
    { name: "Barcode Scanner", category: "Warehouse Tool", stock: 12, status: "Assigned" }
  ];

  const filteredItems = assignedItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase()) ||
    item.status.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    document.title = "Employee Dashboard";
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true" || role !== "Employee") {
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
          <h1>👷 Employee Dashboard</h1>
          <Welcome name={username} />
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="cards">
        <DashboardCard value="150" title="Assigned Products" />
        <DashboardCard value="12" title="Pending Tasks" />
        <DashboardCard value="25" title="Completed Tasks" />
        <DashboardCard value="98%" title="Performance" />
      </div>

      <div className="search-section">
        <h2>🔍 Search Assigned Items</h2>
        <input
          type="text"
          placeholder="Search assigned items..."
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
          heading="Assigned Work"
          items={[
            "Check assigned product list",
            "Update completed stock tasks",
            "Arrange materials in correct rack",
            "Report damaged or missing items"
          ]}
        />

        {role === "Employee" && (
          <DashboardSection
            heading="🧾 Employee Actions"
            items={[
              "Update assigned task status",
              "Report stock mismatch",
              "Mark completed work",
              "View personal work progress"
            ]}
          />
        )}
      </div>
    </div>
  );
}

export default EmployeeDashboard;
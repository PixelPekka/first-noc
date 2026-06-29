import Sidebar from "./pages/sidebar/sidebar";
import StatCard from "./charts/Statcard";
import BarChartCard from "./charts/Bar";
import Alert from "./pages/alert/alert";
import { useState } from "react";

function Dashboard() {
  const [showModal, setShowModal] = useState(false);
  const stats = [
    { title: "Devices Online", value: 124 },
    { title: "Devices Offline", value: 8 },
    { title: "Active Alerts", value: 15 },
    { title: "Critical Issues", value: 3 },
    { title: "CPU Usage", value: "62%" },
    { title: "Memory Usage", value: "74%" },
  ];
  const deviceData = [
    { category: "Routers", count: 15 },
    { category: "Switches", count: 28 },
    { category: "Servers", count: 12 },
    { category: "Firewalls", count: 6 },
    { category: "Access Points", count: 20 },
  ];

  return (
    <>
      <div className="container-fluid p-4" style={{}}>
        <h2 className="mb-4" style={{color:"white"}}>Dashboard</h2>

        <div className="row g-3">
          {stats.map((item, index) => (
            <div className="col-md-3" key={index}>
              <StatCard title={item.title} value={item.value} />
            </div>
          ))}
        </div>
        <div className="container-fluid p-4">
          <BarChartCard
            title="Devices by Category"
            data={deviceData}
            dataKey="count"
            xKey="category"
          />
        </div>
      </div>
    </>
  );
}

export default Dashboard;

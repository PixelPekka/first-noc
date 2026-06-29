import React, { useEffect, useState } from "react";
import "../../static/css/inventory.css";

function Inventory() {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/alerts")
      .then((res) => res.json())
      .then((data) => {
        setDevices(data.data);
      })
      .catch((err) => console.error("Error fetching inventory:", err));
  }, []);

  return (
    <div
      className="inventory-page-wrapper"
      style={{ backgroundColor: "rgba(15, 23, 42, 0.75)" }}
    >
      <div className="inventory-header">
        <h2 className="inventory-title">Device Inventory</h2>
        <div>
          <span className="inventory-subtitle">
            {devices.length} Total Assets Managed
          </span>
        </div>
      </div>

      <div className="inventory-container">
        <div className="table-responsive">
          <table className="cyber-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Device Name</th>
                <th>Type</th>
                <th>IP Address</th>
                <th>Severity</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {devices.map((device) => (
                <tr key={device.ID}>
                  <td>{device.ID}</td>

                  <td className="device-primary-cell">
                    {device["Device Name"]}
                  </td>

                  <td>
                    <span className="badge-type">
                      {device["Device Type"]}
                    </span>
                  </td>

                  <td className="mono-text">
                    {device["IP Address"]}
                  </td>

                  <td>{device.Severity}</td>

                  <td>
                    <span
                      className={`status-pill ${
                        device.Status
                          ? device.Status.toLowerCase()
                          : "open"
                      }`}
                    >
                      <span className="status-dot"></span>
                      {device.Status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default Inventory;
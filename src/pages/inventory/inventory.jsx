import React from "react";
import { devices } from "../../data";
import "../../static/css/inventory.css"; // Import the new sharp stylesheet

function Inventory() {
  return (
    <div className="inventory-page-wrapper" style={{backgroundColor:" rgba(15, 23, 42, 0.75)"}}>
      <div className="inventory-header">
        <h2 className="inventory-title">Device Inventory</h2>
        <div>
        <span className="inventory-subtitle">{devices.length} Total Assets Managed</span>
        </div>
      </div>

      <div className="inventory-container">
        <div className="table-responsive">
          <table className="cyber-table">
            <thead>
              <tr>
                <th>Device Name</th>
                <th>Type</th>
                <th>IP Address</th>
                <th>Vendor</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device) => (
                <tr key={device.id}>
                  <td className="device-primary-cell">{device.name}</td>
                  <td><span className="badge-type">{device.type}</span></td>
                  <td className="mono-text">{device.ip}</td>
                  <td>{device.vendor}</td>
                  <td>{device.location}</td>
                  <td>
                    <span className={`status-pill ${device.status.toLowerCase()}`}>
                      <span className="status-dot"></span>
                      {device.status}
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
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../../static/css/cases.css";

function Case() {
  const { id } = useParams();

  const [cases, setCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [devices, setDevices] = useState([]);
  const [savedcasesTemp, setSavedcasesTemp] = useState([]);

  const handleDelete = async (caseId) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/case/${caseId}/dismiss`,
        {
          method: "PUT",
        },
      );

      const data = await response.json();

      if (response.ok) {
        setCases((prev) => prev.filter((item) => item.caseId !== caseId));
      }

      alert(data.message);
    } catch (err) {
      console.error(err);
    }
  };

  const saveRemarks = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/case/${selectedCase.caseId}/remark`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            remark: selectedCase.remarks,
          }),
        },
      );

      const data = await response.json();

      alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Failed to save remark");
    }
  };
  useEffect(() => {
    fetch("http://localhost:3000/api/list_cases")
      .then((res) => res.json())
      .then((caseData) => {
        setCases(caseData.data);

        fetch("http://localhost:3000/api/alerts")
          .then((res) => res.json())
          .then((alertData) => {
            setDevices(alertData.data);

            if (!id) return;

            const foundCase = caseData.data.find(
              (c) => c.caseId.toString() === id,
            );

            if (!foundCase) return;

            const item = alertData.data.find(
              (d) => d["Device Name"] === foundCase.deviceName,
            );

            setSelectedCase(foundCase);
            setSelectedItem(item);

            console.log(foundCase);
            console.log(item);
          });
      })
      .catch((err) => console.error(err));
  }, [id]);

  const activeCases = cases.filter((c) => c.active === "true");

  if (!id) {
    return (
      <div
        className="cyber-page-wrapper"
        style={{ backgroundColor: " rgba(15, 23, 42, 0.75)" }}
      >
        <div className="cyber-header">
          <h2 className="cyber-title">Incident Center</h2>
          <span className="cyber-subtitle">
            {activeCases.length} Open investigation files
          </span>
        </div>

        <div className="cyber-glass-card">
          {cases.length === 0 ? (
            <div className="empty-cases">
              <span className="status-dot online"></span>
              <p>No active security incidents detected.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="cyber-table">
                <thead>
                  <tr>
                    <th>Case ID</th>
                    <th>Device Link</th>
                    <th>Alert Signature</th>
                    <th>Severity Status</th>
                    <th>Timestamp</th>
                    <th>Operations</th>
                  </tr>
                </thead>
                <tbody>
                  {activeCases.map((item) => (
                    <tr key={item.caseId}>
                      <td className="mono-text text-link">
                        <Link to={`/cases/${item.caseId}/action`}>
                          #{item.caseId}
                        </Link>
                      </td>
                      <td className="device-primary-cell">{item.deviceName}</td>
                      <td>
                        <span className="alert-text-span">{item.alert}</span>
                      </td>
                      <td>
                        <span
                          className={`status-pill ${item.status?.toLowerCase() || "pending"}`}
                        >
                          <span className="status-dot"></span>
                          {item.status || "Investigating"}
                        </span>
                      </td>
                      <td className="time-cell">
                        {new Date(item.createdAt).toLocaleString()}
                      </td>
                      <td>
                        <button
                          className="btn-dismiss-action"
                          onClick={() => handleDelete(item.caseId)}
                        >
                          Dismiss
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- ERROR HANDLING VIEW ---
  if (!selectedCase || !selectedItem) {
    return (
      <div className="cyber-page-wrapper">
        <div className="cyber-glass-card empty-cases">
          <h3 className="cyber-title">File Not Found</h3>
          <p>The incident token reference does not match terminal databanks.</p>
          <Link
            to="/cases"
            className="btn-secondary"
            style={{
              textDecoration: "none",
              display: "inline-block",
              marginTop: "15px",
            }}
          >
            Return to Base
          </Link>
        </div>
      </div>
    );
  }

  // --- VIEW 2: CASE DETAILS & REMARKS ACTION VIEW ---
  return (
    <div className="cyber-page-wrapper">
      <div className="cyber-header">
        <Link to="/cases" className="back-link">
          ← Return to Diagnostics Ledger
        </Link>
        <h2 className="cyber-title">
          Analysis Matrix: File #{selectedCase.caseId}
        </h2>
      </div>

      <div className="detail-grid-layout">
        {/* Left Column: Device Spec Sheet Card */}
        <div className="cyber-glass-card">
          <div className="card-header-accent">
            {/* <span className={`severity-tag ${(selectedItem.alert_type || 'low').toLowerCase()}`}>
              {(selectedItem.alert_type || 'Low Severity').toUpperCase()}
            </span> */}
            <h3 className="device-title-main">{selectedItem["Device Name"]}</h3>
          </div>

          <div className="spec-sheet">
            <div className="spec-row">
              <span className="label">Type</span>
              <span className="value badge-type">
                {selectedItem["Device Type"]}
              </span>
            </div>
            <div className="spec-row">
              <span className="label">Alert Type</span>
              <span className="value mono-text">
                {selectedItem["Alert Type"]}
              </span>
            </div>
            <div className="spec-row">
              <span className="label">Device id</span>
              <span className="value">{selectedItem.id}</span>
            </div>
            <div className="spec-row">
              <span className="label">Severity</span>
              <span className="value alert-text-span">
                {selectedItem["Severity"]}
              </span>
            </div>
            <div className="spec-row">
              <span className="label">Initial Capture Time</span>
              <span className="value time-cell">{selectedCase.createdAt}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interaction Input Terminal */}
        <div className="cyber-glass-card control-panel-card">
          <div className="card-header-accent">
            <h3 className="panel-section-title">Incident Response Log</h3>
          </div>

          <div className="terminal-textarea-container">
            <label className="input-label">
              Operator Diagnostics & Directives
            </label>
            <textarea
              className="cyber-textarea"
              rows="6"
              placeholder="Initialize log sequence notes..."
              value={selectedCase.remarks || ""}
              onChange={(e) =>
                setSelectedCase({
                  ...selectedCase,
                  remarks: e.target.value,
                })
              }
            />
          </div>

          <button className="cyber-btn-primary" onClick={saveRemarks}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default Case;

import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { devices } from "../../data";
import "../../static/css/cases.css"; 

function Case() {
  const { id } = useParams();

  const [cases, setCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleDelete = (caseId) => {
    const updatedCases = cases.filter((item) => item.caseId !== caseId);
    setCases(updatedCases);
    localStorage.setItem("cases", JSON.stringify(updatedCases));
  };

  const saveRemarks = () => {
    const savedCases = JSON.parse(localStorage.getItem("cases")) || [];
    const updatedCases = savedCases.map((c) =>
      c.caseId === selectedCase.caseId
        ? { ...c, remarks: selectedCase.remarks }
        : c
    );
    localStorage.setItem("cases", JSON.stringify(updatedCases));
    alert("System database synchronized: Remarks updated.");
  };

  useEffect(() => {
    const savedCases = JSON.parse(localStorage.getItem("cases")) || [];

    if (!id) {
      setCases(savedCases);
      return;
    }

    const foundCase = savedCases.find((c) => c.caseId.toString() === id);
    if (!foundCase) return;

    const item = devices.find((d) => d.id === foundCase.deviceId);
    setSelectedCase(foundCase);
    setSelectedItem(item);
  }, [id]);

  
  if (!id) {
    return (
      <div className="cyber-page-wrapper"  style={{backgroundColor:" rgba(15, 23, 42, 0.75)"}}>
        <div className="cyber-header">
          <h2 className="cyber-title">Incident Center</h2>
          <span className="cyber-subtitle">{cases.length} Open investigation files</span>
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
                  {cases.map((item) => (
                    <tr key={item.caseId}>
                      <td className="mono-text text-link">
                        <Link to={`/cases/${item.caseId}/action`}>#{item.caseId}</Link>
                      </td>
                      <td className="device-primary-cell">{item.deviceName}</td>
                      <td><span className="alert-text-span">{item.alert}</span></td>
                      <td>
                        <span className={`status-pill ${item.status?.toLowerCase() || 'pending'}`}>
                          <span className="status-dot"></span>
                          {item.status || "Investigating"}
                        </span>
                      </td>
                      <td className="time-cell">{new Date(item.createdAt).toLocaleString()}</td>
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
          <Link to="/cases" className="btn-secondary" style={{textDecoration: 'none', display:'inline-block', marginTop:'15px'}}>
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
        <Link to="/cases" className="back-link">← Return to Diagnostics Ledger</Link>
        <h2 className="cyber-title">Analysis Matrix: File #{selectedCase.caseId}</h2>
      </div>

      <div className="detail-grid-layout">
        {/* Left Column: Device Spec Sheet Card */}
        <div className="cyber-glass-card">
          <div className="card-header-accent">
            <span className={`severity-tag ${(selectedItem.alert_type || 'low').toLowerCase()}`}>
              {(selectedItem.alert_type || 'Low Severity').toUpperCase()}
            </span>
            <h3 className="device-title-main">{selectedItem.name}</h3>
          </div>

          <div className="spec-sheet">
            <div className="spec-row">
              <span className="label">Asset Model / Type</span>
              <span className="value badge-type">{selectedItem.type}</span>
            </div>
            <div className="spec-row">
              <span className="label">Network Terminal Address</span>
              <span className="value mono-text">{selectedItem.ip}</span>
            </div>
            <div className="spec-row">
              <span className="label">Manufacturer System</span>
              <span className="value">{selectedItem.vendor}</span>
            </div>
            <div className="spec-row">
              <span className="label">Physical Grid Location</span>
              <span className="value text-highlight">{selectedItem.location}</span>
            </div>
            <div className="spec-row">
              <span className="label">Pulse Diagnostic</span>
              <span className="value status-text-colored">{selectedItem.status}</span>
            </div>
            <div className="spec-row">
              <span className="label">Trigger Payload</span>
              <span className="value alert-text-span">{selectedItem.alert}</span>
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
            <label className="input-label">Operator Diagnostics & Directives</label>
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
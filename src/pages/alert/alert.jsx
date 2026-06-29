import "../../static/css/alert.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Alert({ isOpen, onClose }) {
  const navigate = useNavigate();

  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/api/alerts")
      .then((res) => res.json())
      .then((data) => {
        setAlerts(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching alerts:", err);
        setLoading(false);
      });
  }, []);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="alert-header">
          <h3 className="alert-title">
            Active Alerts ({alerts.length})
          </h3>
        </div>

        {loading ? (
          <p className="text-center">Loading alerts...</p>
        ) : (
          <>
            {alerts.map((alert, index) => (
              <div
                key={index}
                className={`alert-card ${
                  alert.Severity
                    ? alert.Severity.toLowerCase()
                    : "medium"
                }`}
              >
                <strong>{alert["Device Name"]}</strong>

                <p>
                  <b>{alert["Alert Type"]}</b>
                </p>

                <p>
                  {alert["Device Type"]} | {alert["IP Address"]}
                </p>

                <p>
                  Severity: <b>{alert.Severity}</b>
                </p>

                <p>
                  Status: <b>{alert.Status}</b>
                </p>

                <div className="alert-footer">
                  <button
                    className="create-case-btn"
                    onClick={() => {
                      onClose();
                      navigate(`/review/${alert.id}`);
                    }}
                  >
                    Take Action
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: "10px" }}
                    onClick={onClose}
                  >
                    Close
                  </button>
                </div>
              </div>
            ))}
          </>
        )}

        {!loading && alerts.length === 0 && (
          <p className="text-center">
            No active alerts
          </p>
        )}
      </div>
    </div>
  );
}

export default Alert;
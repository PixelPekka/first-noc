
import "../../static/css/alert.css";
import { devices } from "../../data";
import { useNavigate } from "react-router-dom";

function Alert({ isOpen, onClose }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const activeAlerts = devices.filter(
    (device) => device.alert !== "None"
  );

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="alert-header">
          <h3 className="alert-title">
             Active Alerts ({activeAlerts.length})
          </h3>
        </div>

        {activeAlerts.map((device) => (
          <div
            key={device.id}
            className={`alert-card ${
              device.alert_type
                ? device.alert_type.toLowerCase()
                : "low"
            }`}
          >
            <strong>{device.name}</strong>

            <p>
              {device.alert}
            </p>

            <div className="alert-footer">
              <button
                className="create-case-btn"
                onClick={() => {
                  onClose();
                  navigate(`/review/${device.id}`);
                }}
              >
                Take Action
              </button>

              <button
                type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: "10px" }}
              >
                Close
              </button>
            </div>
          </div>
        ))}

        {activeAlerts.length === 0 && (
          <p className="text-center">
            No active alerts
          </p>
        )}
      </div>
    </div>
  );
}

export default Alert;
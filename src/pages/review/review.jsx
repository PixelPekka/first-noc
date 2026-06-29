import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../../static/css/review.css";

function Review() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [alerts, setAlerts] = useState([]);
  const [device, setDevice] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/alerts")
      .then((res) => res.json())
      .then((data) => {
        setAlerts(data.data);

        const foundAlert = data.data.find((alert) => alert.id === id);
        
        setDevice(foundAlert);
      })
      .catch((err) => console.error(err));
  }, [id]);

  const handleCreateCase = async () => {
    if (!device) return;

    const existingCases = JSON.parse(localStorage.getItem("cases")) || [];

    const newCase = {
      caseId: Date.now(),

      alertId: device.id,

      deviceName: device["Device Name"],

      alert: device["Alert Type"],

      severity: device.Severity,

      status: device.Status,

      ip: device["IP Address"],

      timestamp: device.Timestamp,

      remarks: "",

      createdAt: new Date().toISOString(),

      alertData: device,
    };

    existingCases.push(newCase);

    // localStorage.setItem(
    //   "cases",
    //   JSON.stringify(existingCases)
    // );

    try {
      console.log("Before Fetch");
      await fetch("http://localhost:3000/api/create_case", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          caseId: newCase.caseId,
          alertId: device.id,
          deviceName: device["Device Name"],
          alertType: device["Alert Type"],
          severity: device.Severity,
          status: device.Status,
          ip: device["IP Address"],
          timestamp: device.Timestamp,
          createdAt: newCase.createdAt,
          
        }),
      });
    } catch (err) {
      console.error("Error saving case:", err);
    }

    navigate(`/cases/${newCase.caseId}`);
  };

  if (!device) {
    return <h3>Loading alert...</h3>;
  }

  return (
  
    
      <div className="rev">
        <h3>Alert Details</h3>

        <p>
          <strong>{device["Device Name"]}</strong>
        </p>

        <p>Alert Type: {device["Alert Type"]}</p>

        <p>Severity: {device.Severity}</p>

        <p>IP Address: {device["IP Address"]}</p>

        <p>Status: {device.Status}</p>

        <button className="btn btn-danger" onClick={handleCreateCase}>
          Create Case
        </button>

        <button
          className="btn btn-secondary ms-2"
          onClick={() => navigate("/")}
        >
          Dismiss
        </button>
      </div>
      
    
    
  );
}

export default Review;

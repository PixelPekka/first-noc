import { useParams, useNavigate } from "react-router-dom";
import { devices } from "../../data";
import Sidebar from "../sidebar/sidebar";
import "../../static/css/review.css"
function Review() {
  const { id } = useParams();
  const navigate = useNavigate();

  const device = devices.find((d) => d.id === Number(id));

  const handleCreateCase = () => {
    const existingCases = JSON.parse(localStorage.getItem("cases")) || [];

    const newCase = {
      device: id,
      caseId: Date.now(),
      deviceId: device.id,
      deviceName: device.name,
      alert: device.alert,
      status: "Open",
      remark: "",
      createdAt: new Date().toISOString(),
    };

    existingCases.push(newCase);

    localStorage.setItem("cases", JSON.stringify(existingCases));

    navigate(`/cases/${newCase.caseId}`);
  };
    
  return (
    <div>
      <div  className="rev">
      <h3>descriptions</h3>

      <p>
        <strong>{device.name}</strong>
      </p>

      <p>{device.alert}</p>

      <button className="btn btn-danger" onClick={handleCreateCase}>
        Create Case
      </button>

      <button className="btn btn-secondary ms-2" onClick={() => navigate("/")}>
        Dismiss
      </button>

      
    </div>
    </div>

  );
}
export default Review;

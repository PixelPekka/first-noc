import "../../static/css/sidebar.css";
import Alert from "../alert/alert";
import { useState } from "react";

function Sidebar() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <nav
        className="d-flex flex-column vh bg-dark text-white p-3"
        style={{ width: "200px" , height:"100vh" }} 
      > 
        <h4 className="mb-4">Content</h4>

        <ul className="nav nav-pills flex-column">
          <li className="nav-item">
            <a href="/" className="nav-link text-white">
              Dashboard
            </a>
          </li>

          <li className="nav-item">
            <a href="/inventory" className="nav-link text-white">
              Inventory
            </a>
          </li>

          <li className="nav-item">
            <button
              className="nav-link text-white btn btn-link text-start"
              onClick={() => setShowModal((prev) => !prev)}
            >
              Alerts
            </button>
          </li>

          <li className="nav-item">
            <a href="/cases" className="nav-link text-white">
              Cases
            </a>
          </li>

          <li className="nav-item">
            <a href="/report" className="nav-link text-white">
              Reports
            </a>
          </li> 
        </ul>
      </nav>

      <Alert
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}

export default Sidebar;
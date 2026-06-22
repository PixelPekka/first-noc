import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Dashboard from './dashboard'
import Sidebar from "./pages/sidebar/sidebar";
import Inventory from "./pages/inventory/inventory"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Report from './pages/report/report'
import Case from './pages/cases/cases'
import Review from './pages/review/review'
import CaseActions from './pages/action/action'

function App() {
  const [count, setCount] = useState(0)
 return (
    <BrowserRouter>
      <div className="app-container" style={{display: "flex"}}>
        <Sidebar />
          <Routes>
          <Route path="/" element={<div><Dashboard /></div>} />
          <Route path="/inventory" element={<div style={{width: "100%"}}><Inventory /></div>} /> 
          <Route path="/cases/:id" element={<Case />} />
          <Route path="/cases/" element={<Case />} />
           <Route path="/cases/:id/action" element={<CaseActions />} />
          <Route path="/review/:id" element={<div>< Review/></div>} />
          <Route path="/report" element={<div><Report /></div>} />

        </Routes>
        
      </div>
    </BrowserRouter>
  );
}

export default App

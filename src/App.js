import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import UploadSection from "./components/UploadSection";
import ReportSection from "./components/ReportSection";
import "./styles/App.css";
import LoginPage from "./MEDraxLogin/LoginPage.jsx";
export const ML_BACKEND_URL = process.env.REACT_APP_ML_BACKEND_URL;


const MainApp = () => {
  const [historyId, setHistoryId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);

  /*const handleImageUpload = async (file) => {
  setImageFile(file);
  setReport("");
  setLoading(true);

  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "prompt",
      "Analyze this pediatric chest X-ray and generate a detailed radiology report."
    );

    const response = await fetch("http://127.0.0.1:8000/analyze-image/", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const result = await response.json();
    setReport(result.analysis || "No report generated. Try again.");
  } catch (error) {
    console.error("Error:", error);
    setReport("⚠️ Error generating report. Please try again.");
  }

  setLoading(false);
};*/

const handleImageUpload = async (file) => {
  setImageFile(file);
  setReport("");
  setLoading(true);
  setHistoryId(null);

  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${ML_BACKEND_URL}/analyze-image/`, {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    setReport(result.analysis);
    setHistoryId(result.history_id); // ✅ STORE HERE
  } catch (err) {
    console.error(err);
    setReport("Error generating report");
  }

  setLoading(false);
};

  return (
    <div>
      <header className="navbar">
        <div className="logo">
          <div className="logo-badge">💙</div>
          <div className="logo-text">MedRAX AI</div>
        </div>
        <button className="new-diagnosis-btn" onClick={() => {setImageFile(null); setReport(""); setHistoryId(null);}}>
          <span className="plus">+</span> New Diagnosis
        </button>
      </header>

      <div className="container">
        <div className="left-panel">
          <UploadSection image={imageFile} onImageUpload={handleImageUpload} />
        </div>
        <div className="right-panel">
          <ReportSection report={report} loading={loading} historyId={historyId}/>
        </div>
      </div>
    </div>
  );
};

  const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/reports" element={<MainApp />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

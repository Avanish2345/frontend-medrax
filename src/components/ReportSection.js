import React, { useState, useEffect } from "react";
export const ML_BACKEND_URL = process.env.REACT_APP_ML_BACKEND_URL;



const ReportSection = ({ report, loading, historyId }) => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [qLoading, setQLoading] = useState(false);

  useEffect(() => setAnswer(""), [report]);

  /*const handleFollowUp = async () => {
  if (!question.trim()) return;

  setQLoading(true);
  setAnswer("");

  try {
    const response = await fetch("http://127.0.0.1:8000/ask/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: question,
        report: report,
      }),
    });

    if (!response.ok) {
      throw new Error(`Status ${response.status}`);
    }

    const result = await response.json();
    setAnswer(result.text || "No answer generated.");
  } catch (error) {
    console.error(error);
    setAnswer("Error: Unable to get an answer.");
  }

  setQLoading(false);
  setQuestion("");
};*/
const handleFollowUp = async () => {
  if (!question || !report) return;

  setQLoading(true);
  setAnswer("");
try{
  const response = await fetch(`${ML_BACKEND_URL}/ask/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      //history_id: historyId,
      question: question,
      report: report 
    })
  });
  
    if (!response.ok) {
      throw new Error("Failed to get answer");
    }

  const result = await response.json();
  //setAnswer(result.text);
  setAnswer(result.text || "No answer generated.");
  } catch (err) {
    console.error(err);
    setAnswer("Error getting answer.");
  }

  setQLoading(false);
};



  return (
    <div className="report-box">
      <div className="report-header">
        <div className="report-icon">✦</div>
        <div className="report-title">AI-Generated Report</div>
      </div>

      <div className="report-content">
        {loading ? (
          <div className="skeleton">
            <div className="skeleton-line w90" />
            <div className="skeleton-line w70" />
            <div className="skeleton-line w95" />
            <div className="skeleton-line w60" />
            <div className="skeleton-paragraph" />
          </div>
        ) : (
          <div className="report-text" style={{ whiteSpace: "pre-wrap" }}>
            {report || "No report generated yet. Upload an image to begin."}
          </div>
        )}
      </div>

      <div className="qa-area">
        <div className="qa-label">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
              stroke="#9cc3ff"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Ask a follow-up question</span>
        </div>

        <div className="qa-input-row">
          <input
            className="follow-up-input"
            placeholder="e.g., What are the key findings?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            //onKeyDown={(e) => e.key === "Enter" && handleFollowUp()}
            onKeyDown={(e) => {
            if (e.key === "Enter") {
            e.preventDefault();
            handleFollowUp();
           }
        }}

            disabled={!report || loading || qLoading}
          />
          <button
            type="button"
            className={`follow-up-btn ${qLoading ? "loading" : ""}`}
            onClick={handleFollowUp}
            disabled={!question.trim() || !report || loading || qLoading}
          >
            ➤
          </button>
        </div>

        <div className="qa-answer-area">
          {qLoading && <div className="ai-bubble loading">Thinking...</div>}
          {!qLoading && answer && (
            <div className="ai-bubble" style={{ whiteSpace: "pre-wrap" }}>
              {answer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportSection;

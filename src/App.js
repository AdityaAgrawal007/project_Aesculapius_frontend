import { useState } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {

  const [claim, setClaim] = useState("");
  const [company, setCompany] = useState("");
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const submitClaim = async () => {

    setLoading(true);
    setResult("");

    try{
      const response = await fetch(
        "https://web-production-3f1f9.up.railway.app/review-claim",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            claim_text: claim,
            company: company,
            question: question
          })
        }
      );

      const data = await response.json();
      setResult(data.analysis);

    } finally{
      setLoading(false);
    }
  };

  return (
    <div className="container">

      <h1 className="title">Claim Compliance Checker</h1>

      <label>Claim Text</label>
      <textarea rows="6" value={claim} onChange={(e)=>setClaim(e.target.value)} />

      <label>Insurance Company</label>
      <input value={company} onChange={(e)=>setCompany(e.target.value)} />

      <label>Compliance Question</label>
      <input value={question} onChange={(e)=>setQuestion(e.target.value)} />

      <button onClick={submitClaim}>Run Analysis</button>

      {loading && (
        <div className="loading-text">
          Running analysis...
        </div>
      )}

      {result && !loading && (
        <div className="result-box">
          <h2>Analysis Result</h2>
          <div className="result-text">
            <ReactMarkdown>{result}</ReactMarkdown>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
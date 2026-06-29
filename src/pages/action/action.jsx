import { useState } from "react";
import { useParams } from "react-router-dom";
import { Groq } from "groq-sdk";
import { useEffect } from "react";

const apiKey = import.meta.env.VITE_NOC_KEY;

async function callLlm(input, setAiSummary, setLoading) {
  try {
    setLoading(true);
    setAiSummary("");

    const groq = new Groq({
      apiKey,
      dangerouslyAllowBrowser: true,
    });

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: input,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 1,
      max_completion_tokens: 1024,
      top_p: 1,
      stream: true,
    });

    for await (const chunk of chatCompletion) {
      const content = chunk.choices[0]?.delta?.content || "";

      setAiSummary((prev) => prev + content);
    }
  } catch (err) {
    console.error(err);
    setAiSummary("Error generating AI summary.");
  } finally {
    setLoading(false);
  }
}

function CaseActions() {
  const { id } = useParams();

  const [aiSummary, setAiSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [cases, setCases] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/list_cases")
      .then((res) => res.json())
      .then((caseData) => {
        setCases(caseData.data);
      });
  }, []);

  const selectedCase = cases.find((c) => c.caseId.toString() === id);

  if (!selectedCase) {
    return <h2>Case not found</h2>;
  }

  const handleAnalyze = async () => {
    const mlInput = `
Case ID: ${selectedCase.caseId}

Device Name: ${selectedCase.deviceName}

Alert:
${selectedCase.alert}

Remarks:
${selectedCase.remarks || "No remarks added"}

Analyze this network incident and provide:
1. Summary
2. Root Cause
3. Impact
4. Recommended Action
`;

    await callLlm(mlInput, setAiSummary, setLoading);
  };

  return (
    <div className="container-fluid p-3">
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "flex-start",
        }}
      >
        {/* Left Card */}
        <div
          className="card p-3"
          style={{
            width: "35%",
          }}
        >
          <h2>Case Action Page</h2>

          <p>
            <strong>Case ID:</strong> {selectedCase.caseId}
          </p>

          <p>
            <strong>Device:</strong> {selectedCase.deviceName}
          </p>

          <p>
            <strong>Alert:</strong> {selectedCase.alert}
          </p>

          <p>
            <strong>Remarks:</strong>
          </p>

          <div className="border p-2 bg-light">
            {selectedCase.remarks || "No remarks added"}
          </div>
        </div>

        {/* Right Section */}
        <div style={{ flex: 1 }}>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <label className="form-label mb-0">
              <strong>AI Summary</strong>
            </label>

            <button
              className="btn btn-primary"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Analyze with AI"}
            </button>
          </div>

          <textarea
            className="form-control"
            rows="18"
            value={aiSummary}
            onChange={(e) => setAiSummary(e.target.value)}
            placeholder="AI-generated summary will appear here..."
          />
        </div>
      </div>
    </div>
  );
}

export default CaseActions;

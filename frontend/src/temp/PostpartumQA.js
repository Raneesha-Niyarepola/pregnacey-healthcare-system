import React, { useState } from "react";
import api from "../services/axiosConfig";
import "./PostpartumQA.css";

function PostpartumQA() {
  const questions = [
    { id: "age", label: "Age (years)", type: "number", value: "" },
    {
      id: "sad_tearful",
      label: "Feeling sad or tearful",
      type: "select",
      value: "",
    },
    {
      id: "irritable",
      label: "Irritable toward baby and partner",
      type: "select",
      value: "",
    },
    {
      id: "sleep_trouble",
      label: "Trouble sleeping at night",
      type: "select",
      value: "",
    },
    {
      id: "concentration",
      label: "Problem concentrating or making decisions",
      type: "select",
      value: "",
    },
    {
      id: "appetite",
      label: "Overeating or loss of appetite",
      type: "select",
      value: "",
    },
    { id: "anxious", label: "Feeling anxious", type: "select", value: "" },
    { id: "guilt", label: "Feeling of guilt", type: "select", value: "" },
    {
      id: "bonding",
      label: "Problems of bonding with baby",
      type: "select",
      value: "",
    },
  ];

  const [formData, setFormData] = useState(
    questions.reduce((acc, q) => ({ ...acc, [q.id]: q.value }), {}),
  );
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const validateForm = () => {
    for (let key in formData) {
      if (!formData[key]) {
        setError("All fields are required");
        return false;
      }
    }
    return true;
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError("");

    try {
      // Convert form data to numeric values for symptoms (1 = Yes, 0 = No)
      const data = {
        age: parseInt(formData.age),
        sad_tearful: formData.sad_tearful === "yes" ? 1 : 0,
        irritable: formData.irritable === "yes" ? 1 : 0,
        sleep_trouble: formData.sleep_trouble === "yes" ? 1 : 0,
        concentration: formData.concentration === "yes" ? 1 : 0,
        appetite: formData.appetite === "yes" ? 1 : 0,
        anxious: formData.anxious === "yes" ? 1 : 0,
        guilt: formData.guilt === "yes" ? 1 : 0,
        bonding: formData.bonding === "yes" ? 1 : 0,
      };

      // Replace with your actual endpoint
      const response = await api.post("/predict/postpartum", data);

      setResult({
        has_depression: response.data.has_depression || false,
        confidence: response.data.confidence || 0.85,
        risk_score: response.data.risk_score || 0,
      });
    } catch (err) {
      console.error("Error predicting postpartum depression:", err);
      setError("Failed to analyze responses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="postpartum-container">
      <div className="card">
        <div className="card-header bg-info text-white">
          <h3>👶 Postpartum Depression Screening</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handlePredict}>
            <div className="form-section">
              {questions.map((q) => (
                <div key={q.id} className="mb-3">
                  <label className="form-label fw-bold">{q.label}</label>
                  {q.type === "number" ? (
                    <input
                      type="number"
                      className="form-control"
                      name={q.id}
                      value={formData[q.id]}
                      onChange={handleChange}
                      placeholder="Enter age"
                      min="0"
                      max="100"
                    />
                  ) : (
                    <select
                      className="form-select"
                      name={q.id}
                      value={formData[q.id]}
                      onChange={handleChange}
                    >
                      <option value="">-- Select --</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  )}
                </div>
              ))}
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button
              type="submit"
              className="btn btn-info btn-lg w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Analyzing...
                </>
              ) : (
                "Analyze Responses"
              )}
            </button>
          </form>

          {result && (
            <div className="mt-4">
              <div
                className={`alert alert-${
                  result.has_depression ? "danger" : "success"
                } p-4`}
              >
                <h4 className="mb-3">Screening Result:</h4>
                <h2 className="mb-2">
                  {result.has_depression
                    ? "⚠️ May Have Postpartum Depression"
                    : "✓ No Postpartum Depression Detected"}
                </h2>
                <div className="result-details">
                  <p className="mb-1">
                    <strong>Risk Score:</strong> {result.risk_score.toFixed(2)}%
                  </p>
                  <p className="mb-0">
                    <strong>Confidence Level:</strong>{" "}
                    {(result.confidence * 100).toFixed(2)}%
                  </p>
                </div>
                {result.has_depression && (
                  <div className="alert alert-warning mt-3 mb-0">
                    <p className="mb-0">
                      ⚠️ Please consult with a healthcare professional for
                      proper evaluation and support.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PostpartumQA;

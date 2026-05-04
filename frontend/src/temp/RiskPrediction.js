import React, { useState } from "react";
import api from "../services/axiosConfig";
import "./RiskPrediction.css";

function RiskPrediction() {
  const [formData, setFormData] = useState({
    age: "",
    systolicBP: "",
    diastolicBP: "",
    bloodSugar: "",
    bodyTemperature: "",
    heartRate: "",
  });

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
    const {
      age,
      systolicBP,
      diastolicBP,
      bloodSugar,
      bodyTemperature,
      heartRate,
    } = formData;

    if (
      !age ||
      !systolicBP ||
      !diastolicBP ||
      !bloodSugar ||
      !bodyTemperature ||
      !heartRate
    ) {
      setError("All fields are required");
      return false;
    }

    if (age < 0 || age > 100) {
      setError("Age must be between 0 and 100");
      return false;
    }

    return true;
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Replace with your actual endpoint
      const response = await api.post("/predict/risk", {
        age: parseFloat(formData.age),
        systolic_bp: parseFloat(formData.systolicBP),
        diastolic_bp: parseFloat(formData.diastolicBP),
        blood_sugar: parseFloat(formData.bloodSugar),
        body_temperature: parseFloat(formData.bodyTemperature),
        heart_rate: parseFloat(formData.heartRate),
      });

      setResult({
        risk_level: response.data.risk_level || "Low Risk",
        confidence: response.data.confidence || 0.95,
      });
    } catch (err) {
      console.error("Error predicting risk:", err);
      setError("Failed to predict risk. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel.toLowerCase()) {
      case "high risk":
        return "danger";
      case "mid risk":
      case "medium risk":
        return "warning";
      case "low risk":
        return "success";
      default:
        return "info";
    }
  };

  return (
    <div className="risk-prediction-container">
      <div className="card">
        <div className="card-header bg-primary text-white">
          <h3>⚕️ Pregnancy Health Risk Prediction</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handlePredict}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Age (years)</label>
                <input
                  type="number"
                  className="form-control"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter age"
                  min="0"
                  max="100"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Systolic BP (mmHg)</label>
                <input
                  type="number"
                  className="form-control"
                  name="systolicBP"
                  value={formData.systolicBP}
                  onChange={handleChange}
                  placeholder="From 0 - 200"
                  min="0"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Diastolic BP (mmHg)</label>
                <input
                  type="number"
                  className="form-control"
                  name="diastolicBP"
                  value={formData.diastolicBP}
                  onChange={handleChange}
                  placeholder="From 0 - 200"
                  min="0"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Blood Sugar (mg/dL)</label>
                <input
                  type="number"
                  className="form-control"
                  name="bloodSugar"
                  value={formData.bloodSugar}
                  onChange={handleChange}
                  placeholder="From 0 - 1000"
                  min="0"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Body Temperature (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  className="form-control"
                  name="bodyTemperature"
                  value={formData.bodyTemperature}
                  onChange={handleChange}
                  placeholder="From 35 - 42"
                  min="35"
                  max="42"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Heart Rate (bpm)</label>
                <input
                  type="number"
                  className="form-control"
                  name="heartRate"
                  value={formData.heartRate}
                  onChange={handleChange}
                  placeholder="From 0 - 200"
                  min="0"
                />
              </div>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Analyzing...
                </>
              ) : (
                "Predict Risk"
              )}
            </button>
          </form>

          {result && (
            <div className="mt-4">
              <div
                className={`alert alert-${getRiskColor(result.risk_level)} p-4`}
              >
                <h4 className="mb-2">Risk Assessment Result:</h4>
                <h2 className="mb-2">{result.risk_level}</h2>
                <p className="mb-0">
                  Confidence:{" "}
                  <strong>{(result.confidence * 100).toFixed(2)}%</strong>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RiskPrediction;

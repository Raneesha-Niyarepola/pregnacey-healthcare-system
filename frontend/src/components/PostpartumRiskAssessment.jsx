import React, { useState } from "react";
import api from "../services/axiosConfig";
import "./PostpartumRiskAssessment.css";

const POSTPARTUM_ENDPOINT = "/postpartum-predict";

const PostpartumRiskAssessment = () => {
  const [formData, setFormData] = useState({
    age: "",
    feeling_sad_or_tearful: "",
    irritable_towards_baby_partner: "",
    trouble_sleeping_at_night: "",
    problems_concentrating: "",
    suicide_attempt: "",
    overeating_or_loss_of_appetite: "",
    feeling_anxious: "",
    feeling_of_guilt: "",
    problems_bonding_with_baby: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ageOptions = ["25-30", "30-35", "35-40", "40-45"];
  const yesNoSometimesOptions = ["Yes", "No", "Sometimes"];

  const handleSelectChange = (fieldName, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  const handlePredict = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await api.post(POSTPARTUM_ENDPOINT, formData);
      setResult(response.data);
    } catch (err) {
      console.error("Postpartum prediction error:", err);
      setError(
        "Unable to reach the API. Please try again or verify your backend endpoint.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      age: "",
      feeling_sad_or_tearful: "",
      irritable_towards_baby_partner: "",
      trouble_sleeping_at_night: "",
      problems_concentrating: "",
      suicide_attempt: "",
      overeating_or_loss_of_appetite: "",
      feeling_anxious: "",
      feeling_of_guilt: "",
      problems_bonding_with_baby: "",
    });
    setResult(null);
    setError("");
  };

  const getRiskLevel = (prediction) => {
    const lower = prediction.toLowerCase();
    if (lower.includes("high")) return { badge: "High Risk", color: "danger" };
    if (lower.includes("moderate"))
      return { badge: "Moderate Risk", color: "warning" };
    if (lower.includes("low")) return { badge: "Low Risk", color: "success" };
    return { badge: "Assessment Complete", color: "info" };
  };

  return (
    <div className="postpartum-risk-assessment">
      <div className="card shadow-sm border-0 pink-card">
        <div className="card-body p-4">
          <div className="mb-4">
            <h2 className="h4 text-pink-title">
              Postpartum Depression Risk Assessment
            </h2>
            <p className="text-muted mb-0">
              Complete this questionnaire to assess the risk of postpartum
              depression.
            </p>
          </div>

          <div className="assessment-form">
            {/* Age Selector */}
            <div className="form-section mb-4">
              <h5 className="text-pink-title mb-3">Personal Information</h5>
              <div className="mb-3">
                <label className="form-label fw-600 text-dark">Age Range</label>
                <select
                  className="form-select form-select-lg pink-select"
                  value={formData.age}
                  onChange={(e) => handleSelectChange("age", e.target.value)}
                >
                  {ageOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mental Health Section */}
            <div className="form-section mb-4">
              <h5 className="text-pink-title mb-3">
                Mental Health & Emotional State
              </h5>

              {[
                {
                  key: "feeling_sad_or_tearful",
                  label: "Do you feel sad or tearful?",
                },
                {
                  key: "feeling_anxious",
                  label: "Do you feel anxious?",
                },
                {
                  key: "feeling_of_guilt",
                  label: "Do you have feelings of guilt?",
                },
                {
                  key: "problems_concentrating",
                  label: "Do you have problems concentrating?",
                },
                {
                  key: "suicide_attempt",
                  label: "Have you attempted suicide?",
                },
              ].map((field) => (
                <div key={field.key} className="mb-3">
                  <label className="form-label fw-600 text-dark">
                    {field.label}
                  </label>
                  <div className="button-group">
                    {yesNoSometimesOptions.map((opt) => (
                      <button
                        key={opt}
                        className={`btn-option ${formData[field.key] === opt ? "active" : ""}`}
                        onClick={() => handleSelectChange(field.key, opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Physical & Sleep Section */}
            <div className="form-section mb-4">
              <h5 className="text-pink-title mb-3">
                Sleep & Physical Wellbeing
              </h5>

              {[
                {
                  key: "trouble_sleeping_at_night",
                  label: "Do you have trouble sleeping at night?",
                },
                {
                  key: "overeating_or_loss_of_appetite",
                  label: "Do you experience overeating or loss of appetite?",
                },
              ].map((field) => (
                <div key={field.key} className="mb-3">
                  <label className="form-label fw-600 text-dark">
                    {field.label}
                  </label>
                  <div className="button-group">
                    {yesNoSometimesOptions.map((opt) => (
                      <button
                        key={opt}
                        className={`btn-option ${formData[field.key] === opt ? "active" : ""}`}
                        onClick={() => handleSelectChange(field.key, opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Relationship Section */}
            <div className="form-section mb-4">
              <h5 className="text-pink-title mb-3">Family & Bonding</h5>

              {[
                {
                  key: "irritable_towards_baby_partner",
                  label: "Do you feel irritable towards your baby or partner?",
                },
                {
                  key: "problems_bonding_with_baby",
                  label: "Do you have problems bonding with your baby?",
                },
              ].map((field) => (
                <div key={field.key} className="mb-3">
                  <label className="form-label fw-600 text-dark">
                    {field.label}
                  </label>
                  <div className="button-group">
                    {yesNoSometimesOptions.map((opt) => (
                      <button
                        key={opt}
                        className={`btn-option ${formData[field.key] === opt ? "active" : ""}`}
                        onClick={() => handleSelectChange(field.key, opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="action-buttons d-flex flex-wrap gap-2 mt-4">
              <button
                className="btn btn-pink btn-lg flex-grow-1"
                onClick={handlePredict}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Assessing...
                  </>
                ) : (
                  "Assess Risk"
                )}
              </button>
              <button
                className="btn btn-outline-secondary btn-lg flex-grow-1"
                onClick={handleReset}
                disabled={loading}
              >
                Reset Form
              </button>
            </div>

            {error && (
              <div className="alert alert-danger mt-4 mb-0" role="alert">
                {error}
              </div>
            )}

            {/* Result Display */}
            {result && (
              <div className="result-card mt-4 p-4 rounded-4 bg-white border pink-border">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h5 className="text-pink-title mb-0">Assessment Result</h5>
                  <span
                    className={`badge bg-${getRiskLevel(result.prediction).color} text-white`}
                  >
                    {getRiskLevel(result.prediction).badge}
                  </span>
                </div>

                <div className="result-content">
                  <div className="result-box p-4 rounded-3 bg-pink-soft mb-3">
                    <div className="text-uppercase small text-muted mb-2">
                      Prediction
                    </div>
                    <div className="fs-5 fw-bold text-dark">
                      {result.prediction}
                    </div>
                  </div>

                  <div className="alert alert-info mt-3 mb-0">
                    <strong>⚠️ Important:</strong> This assessment is for
                    informational purposes only. Please consult with a
                    healthcare provider for professional evaluation and support.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostpartumRiskAssessment;

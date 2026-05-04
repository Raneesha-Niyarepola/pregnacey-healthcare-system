import React, { useState, useRef } from "react";
import api from "../services/axiosConfig";
import "./UltrasoundClassifier.css";

function UltrasoundClassifier() {
  const [image, setImage] = useState(null);
  const [imageURL, setImageURL] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleFileSelect = (file) => {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file");
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB");
      return;
    }

    setError("");
    setResult(null);
    setImage(file);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageURL(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!image) {
      setError("Please select an ultrasound image");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("image", image);

      // Replace with your actual endpoint
      const response = await api.post("/predict/ultrasound", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult({
        classification: response.data.classification || "Normal",
        confidence: response.data.confidence || 0.95,
        details: response.data.details || "Analysis complete",
        anomalies: response.data.anomalies || [],
      });
    } catch (err) {
      console.error("Error analyzing ultrasound:", err);
      setError(
        "Failed to analyze image. Please try again with a different image.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setImageURL("");
    setResult(null);
    setError("");
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="ultrasound-classifier-container">
      <div className="card">
        <div className="card-header bg-warning text-white">
          <h3>🖼️ Ultrasound Image Classifier</h3>
        </div>

        <div className="card-body">
          <div
            className={`drag-drop-area ${dragActive ? "active" : ""} ${imageURL ? "has-image" : ""}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => !imageURL && inputRef.current?.click()}
          >
            {!imageURL ? (
              <div className="drop-content">
                <div className="drop-icon">📤</div>
                <h4>Drag and drop your ultrasound image here</h4>
                <p>or click to browse</p>
                <small className="text-muted">
                  Supported formats: JPG, PNG, GIF. Max size: 10MB
                </small>
              </div>
            ) : (
              <div className="image-preview">
                <img src={imageURL} alt="Ultrasound preview" />
              </div>
            )}

            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>

          {imageURL && (
            <div className="mt-3 text-center">
              <button
                className="btn btn-secondary btn-sm me-2"
                onClick={handleReset}
                disabled={loading}
              >
                Change Image
              </button>
              <button
                className="btn btn-warning btn-sm"
                onClick={handleAnalyze}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Analyzing...
                  </>
                ) : (
                  "🔍 Analyze Image"
                )}
              </button>
            </div>
          )}

          {error && <div className="alert alert-danger mt-3">{error}</div>}

          {result && (
            <div className="mt-4">
              <div className="card border-0 bg-light">
                <div className="card-body">
                  <h5 className="card-title mb-3">📋 Analysis Results:</h5>

                  <div className="result-item mb-3">
                    <strong>Classification:</strong>
                    <p className="mb-0 fs-5 text-primary">
                      {result.classification}
                    </p>
                  </div>

                  <div className="result-item mb-3">
                    <strong>Confidence:</strong>
                    <div className="progress">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{ width: `${result.confidence * 100}%` }}
                      >
                        {(result.confidence * 100).toFixed(2)}%
                      </div>
                    </div>
                  </div>

                  <div className="result-item mb-3">
                    <strong>Details:</strong>
                    <p className="mb-0">{result.details}</p>
                  </div>

                  {result.anomalies && result.anomalies.length > 0 && (
                    <div className="result-item">
                      <strong>Anomalies Detected:</strong>
                      <ul className="mb-0 mt-2">
                        {result.anomalies.map((anomaly, index) => (
                          <li key={index} className="text-danger">
                            {anomaly}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="alert alert-info mt-3 mb-0">
                <p className="mb-0">
                  ℹ️ This analysis is for informational purposes only. Please
                  consult with your healthcare provider for medical advice.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UltrasoundClassifier;

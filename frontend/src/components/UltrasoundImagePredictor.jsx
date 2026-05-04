import React, { useRef, useState } from "react";
import api from "../services/axiosConfig";
import "./UltrasoundImagePredictor.css";

const PREDICT_ENDPOINT = "/ultrasound-predict";

const UltrasoundImagePredictor = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const resetForm = () => {
    setFile(null);
    setPreviewUrl("");
    setResult(null);
    setError("");
    setDragActive(false);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleFile = (selectedFile) => {
    setError("");
    if (!selectedFile) {
      return;
    }

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please upload a valid image file.");
      return;
    }

    if (selectedFile.size > 12 * 1024 * 1024) {
      setError("Please upload an image smaller than 12MB.");
      return;
    }

    setFile(selectedFile);
    setResult(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target.result);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];
    handleFile(selectedFile);
  };

  const handleDrag = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.type === "dragenter" || event.type === "dragover") {
      setDragActive(true);
    } else if (event.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
    const droppedFile = event.dataTransfer?.files?.[0];
    handleFile(droppedFile);
  };

  const handlePredict = async () => {
    if (!file) {
      setError("Please upload an image before clicking Predict.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await api.post(PREDICT_ENDPOINT, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult({
        classIndex: response.data.class_index,
        prediction: response.data.prediction,
        confidence: response.data.confidence,
      });
    } catch (err) {
      console.error("Ultrasound prediction error:", err);
      setError(
        "Unable to reach the prediction API. Please try again or verify your backend endpoint.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ultrasound-predictor">
      <div className="card shadow-sm border-0 pink-card">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div>
              <h2 className="h4 text-pink-title">Ultrasound Image Predictor</h2>
              <p className="text-muted mb-0">
                Drag and drop an ultrasound image, then click Predict to see the
                classification.
              </p>
            </div>
          </div>

          <div className="row gy-4">
            <div className="col-lg-6">
              <div
                className={`drop-zone p-4 rounded-4 text-center ${dragActive ? "drag-active" : ""} ${previewUrl ? "has-preview" : ""}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
              >
                {previewUrl ? (
                  <div className="preview-container">
                    <img
                      src={previewUrl}
                      alt="Uploaded preview"
                      className="img-fluid rounded-3"
                    />
                  </div>
                ) : (
                  <>
                    <div className="drop-icon mb-3">📤</div>
                    <h5 className="mb-2">Drag & drop image here</h5>
                    <p className="mb-2 text-muted">or click to browse</p>
                    <small className="text-muted">
                      Supported: JPG, PNG, GIF · Max 12MB
                    </small>
                  </>
                )}
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="d-none"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card border-0 bg-white p-3 pink-panel h-100">
                <div className="card-body">
                  <h5 className="card-title text-pink-title">Upload Summary</h5>
                  <p className="card-text text-muted mb-3">
                    Once an image is uploaded, press Predict to see result.
                  </p>

                  <ul className="list-group list-group-flush mb-3">
                    <li className="list-group-item bg-transparent px-0 py-2">
                      <strong>Selected file:</strong>
                      <div>{file ? file.name : "No file selected"}</div>
                    </li>
                    <li className="list-group-item bg-transparent px-0 py-2">
                      <strong>File type:</strong>
                      <div>{file ? file.type : "—"}</div>
                    </li>
                    <li className="list-group-item bg-transparent px-0 py-2">
                      <strong>File size:</strong>
                      <div>
                        {file
                          ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                          : "—"}
                      </div>
                    </li>
                  </ul>

                  <div className="d-flex flex-wrap gap-2">
                    <button
                      className="btn btn-pink btn-lg"
                      onClick={handlePredict}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Predicting...
                        </>
                      ) : (
                        "Predict"
                      )}
                    </button>
                    <button
                      className="btn btn-outline-secondary btn-lg"
                      onClick={resetForm}
                      disabled={loading && !file}
                    >
                      Reset
                    </button>
                  </div>

                  {error && (
                    <div className="alert alert-danger mt-4 mb-0" role="alert">
                      {error}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {result && (
            <div className="result-card mt-4 p-4 rounded-4 bg-white border pink-border">
              <h5 className="mb-3 text-pink-title">Prediction Result</h5>
              <div className="row gy-3">
            
                <div className="col-md-6">
                  <div className="result-box p-3 rounded-3 bg-pink-soft">
                    <div className="text-uppercase small text-muted">
                      Prediction
                    </div>
                    <div className="fs-3 fw-bold text-capitalize">
                      {result.prediction}
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="result-box p-3 rounded-3 bg-pink-soft">
                    <div className="text-uppercase small text-muted">
                      Confidence
                    </div>
                    <div className="fs-3 fw-bold">
                      {(result.confidence * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
    
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UltrasoundImagePredictor;

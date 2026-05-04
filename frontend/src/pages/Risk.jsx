import { useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import api from "../services/axiosConfig";

const Risk = () => {
  const [formData, setFormData] = useState({
    age: "",
    systolic_bp: "",
    diastolic_bp: "",
    bs: "",
    body_temp: "",
    heart_rate: "",
  });

  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction("");

    try {
      const res = await api.post("/risk-predict", formData); // sample endpoint
      setPrediction(res.data.prediction);
    } catch (err) {
      setPrediction("Error fetching prediction");
    }

    setLoading(false);
  };

  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12">
          <Header />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-10">
          <div
            className="card shadow-lg p-4"
            style={{ backgroundColor: "#ffe4ec", borderRadius: "15px" }}
          >
            <h3 className="text-center mb-4" style={{ color: "#d63384" }}>
              Health Risk Prediction
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="row">
                {/* Age */}
                <div className="col-md-4 mb-3">
                  <label className="form-label">Age</label>
                  <input
                    type="number"
                    className="form-control"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Systolic BP */}
                <div className="col-md-4 mb-3">
                  <label className="form-label">Systolic BP</label>
                  <input
                    type="number"
                    className="form-control"
                    name="systolic_bp"
                    value={formData.systolic_bp}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Diastolic BP */}
                <div className="col-md-4 mb-3">
                  <label className="form-label">Diastolic BP</label>
                  <input
                    type="number"
                    className="form-control"
                    name="diastolic_bp"
                    value={formData.diastolic_bp}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Blood Sugar */}
                <div className="col-md-4 mb-3">
                  <label className="form-label">Blood Sugar</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    name="bs"
                    value={formData.bs}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Body Temp */}
                <div className="col-md-4 mb-3">
                  <label className="form-label">Body Temperature (°C)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    name="body_temp"
                    value={formData.body_temp}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Heart Rate */}
                <div className="col-md-4 mb-3">
                  <label className="form-label">Heart Rate</label>
                  <input
                    type="number"
                    className="form-control"
                    name="heart_rate"
                    value={formData.heart_rate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="text-center mt-3">
                <button
                  type="submit"
                  className="btn px-4"
                  style={{
                    backgroundColor: "#ff69b4",
                    color: "#fff",
                    borderRadius: "25px",
                  }}
                  disabled={loading}
                >
                  {loading ? "Predicting..." : "Predict Risk"}
                </button>
              </div>
            </form>

            {/* Prediction Result */}
            {prediction && (
              <div className="mt-4 text-center">
                <div
                  className="p-3"
                  style={{
                    backgroundColor: "#fff0f5",
                    borderRadius: "10px",
                    border: "1px solid #ffb6c1",
                  }}
                >
                  <h5 style={{ color: "#c2185b" }}>Prediction Result</h5>
                  <h4 className="fw-bold">{prediction}</h4>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Risk;
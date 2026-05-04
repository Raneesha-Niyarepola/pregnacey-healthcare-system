import React, { useState, useRef } from "react";
import api from "../services/axiosConfig";
import "./VoiceDetector.css";

function VoiceDetector() {
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recordingTime, setRecordingTime] = useState(0);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks.current = [];
      setRecordingTime(0);
      setError("");
      setResult(null);

      mediaRecorder.current = new MediaRecorder(stream);

      mediaRecorder.current.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      mediaRecorder.current.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: "audio/wav" });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);
      };

      mediaRecorder.current.start();
      setRecording(true);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setError("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && recording) {
      mediaRecorder.current.stop();
      mediaRecorder.current.stream.getTracks().forEach((track) => track.stop());
      clearInterval(timerRef.current);
      setRecording(false);
    }
  };

  const handleAnalyzeAudio = async () => {
    if (!audioURL) {
      setError("Please record audio first");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const audioBlob = new Blob(audioChunks.current, { type: "audio/wav" });
      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.wav");

      // Replace with your actual endpoint
      const response = await api.post("/predict/voice-depression", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult({
        has_depression: response.data.has_depression || false,
        confidence: response.data.confidence || 0.85,
        analysis: response.data.analysis || "Audio analysis complete.",
      });
    } catch (err) {
      console.error("Error analyzing audio:", err);
      setError("Failed to analyze audio. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAudioURL("");
    setResult(null);
    setError("");
    setRecordingTime(0);
    audioChunks.current = [];
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="voice-detector-container">
      <div className="card">
        <div className="card-header bg-success text-white">
          <h3>🎙️ Voice-Based Depression Screening</h3>
        </div>

        <div className="card-body">
          <div className="voice-recording-area">
            <div className="recording-controls">
              <div
                className={`recording-indicator ${recording ? "active" : ""}`}
              >
                {recording && <span className="pulse"></span>}
                <span className="status-text">
                  {recording ? "Recording..." : "Ready to record"}
                </span>
              </div>

              {recording && (
                <div className="recording-time">
                  {formatTime(recordingTime)}
                </div>
              )}

              <div className="button-group">
                {!recording ? (
                  <button
                    className="btn btn-danger btn-lg"
                    onClick={startRecording}
                    disabled={!!audioURL}
                  >
                    <span className="me-2">🎤</span>
                    Start Recording
                  </button>
                ) : (
                  <button
                    className="btn btn-warning btn-lg"
                    onClick={stopRecording}
                  >
                    <span className="me-2">⏹️</span>
                    Stop Recording
                  </button>
                )}

                {audioURL && (
                  <button
                    className="btn btn-secondary btn-lg"
                    onClick={handleReset}
                  >
                    <span className="me-2">🔄</span>
                    Clear
                  </button>
                )}
              </div>
            </div>

            {audioURL && (
              <div className="audio-playback mt-4">
                <label className="form-label">Recorded Audio:</label>
                <audio controls className="w-100">
                  <source src={audioURL} type="audio/wav" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            )}

            {error && <div className="alert alert-danger mt-3">{error}</div>}

            {audioURL && (
              <button
                className="btn btn-success btn-lg w-100 mt-3"
                onClick={handleAnalyzeAudio}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Analyzing Voice...
                  </>
                ) : (
                  "🔍 Analyze Voice"
                )}
              </button>
            )}
          </div>

          {result && (
            <div className="mt-4">
              <div
                className={`alert alert-${result.has_depression ? "danger" : "success"} p-4`}
              >
                <h4 className="mb-3">Voice Analysis Result:</h4>
                <h2 className="mb-2">
                  {result.has_depression
                    ? "⚠️ Possible Depression Detected"
                    : "✓ No Depression Detected"}
                </h2>
                <p className="mb-2">
                  <strong>Analysis:</strong> {result.analysis}
                </p>
                <p className="mb-0">
                  <strong>Confidence:</strong>{" "}
                  {(result.confidence * 100).toFixed(2)}%
                </p>
                {result.has_depression && (
                  <div className="alert alert-warning mt-3 mb-0">
                    <p className="mb-0">
                      ⚠️ If you're experiencing depression, please reach out to
                      a healthcare professional.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="info-box mt-4">
            <p className="text-muted small">
              💡 <strong>Tip:</strong> For best results, speak naturally for
              30-60 seconds about how you've been feeling recently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VoiceDetector;

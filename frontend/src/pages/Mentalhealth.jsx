import { useState, useRef } from "react";
import Header from "../components/Header";
import api from "../services/axiosConfig";

const MentalHealth = () => {
  const [file, setFile] = useState(null);
  const [audioURL, setAudioURL] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const streamRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setAudioURL(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      let mimeType = "";

      if (MediaRecorder.isTypeSupported("audio/webm")) {
        mimeType = "audio/webm";
      } else if (MediaRecorder.isTypeSupported("audio/mp4")) {
        mimeType = "audio/mp4";
      } else if (MediaRecorder.isTypeSupported("audio/ogg")) {
        mimeType = "audio/ogg";
      }

      const mediaRecorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const finalMimeType = mediaRecorder.mimeType || mimeType || "audio/webm";

        const audioBlob = new Blob(audioChunksRef.current, {
          type: finalMimeType,
        });

        let extension = "webm";

        if (finalMimeType.includes("mp4")) {
          extension = "mp4";
        } else if (finalMimeType.includes("ogg")) {
          extension = "ogg";
        } else if (finalMimeType.includes("wav")) {
          extension = "wav";
        } else if (finalMimeType.includes("webm")) {
          extension = "webm";
        }

        const recordedFile = new File(
          [audioBlob],
          `recorded-audio.${extension}`,
          {
            type: finalMimeType,
            lastModified: Date.now(),
          }
        );

        // Same behavior as uploaded file
        setFile(recordedFile);
        setAudioURL(URL.createObjectURL(recordedFile));
        setResult(null);

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
          streamRef.current = null;
        }
      };

      mediaRecorder.start();
      setRecording(true);
      setResult(null);
    } catch (err) {
      console.error(err);
      alert("Microphone permission denied or not available");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select or record an audio file");
      return;
    }

    const formData = new FormData();

    // Selected file and recorded file both use this same field
    formData.append("audio_file", file);

    try {
      setLoading(true);

      const res = await api.post("mental-health", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Error uploading file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container-fluid min-vh-100"
      style={{ backgroundColor: "#ffe4ec" }}
    >
      <div className="row">
        <div className="col-12">
          <Header />
        </div>
      </div>

      <div className="row justify-content-center align-items-center mt-5">
        <div className="col-md-8">
          <div className="card shadow-lg border-0 rounded-3">
            <div
              className="card-header text-white text-center py-3"
              style={{ backgroundColor: "#ff7fa3" }}
            >
              <h3 className="mb-0 fw-bold">
                Upload Audio for Mental Health Analysis
              </h3>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Select Audio File
                  </label>

                  <input
                    type="file"
                    className="form-control"
                    accept="audio/*"
                    onChange={handleFileChange}
                  />
                </div>

                <div className="text-center my-3 fw-bold text-muted">OR</div>

                <div className="mb-3">
                  {!recording ? (
                    <button
                      type="button"
                      className="btn w-100 text-white"
                      style={{ backgroundColor: "#ff4d88" }}
                      onClick={startRecording}
                      disabled={loading}
                    >
                      🎤 Start Recording
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn w-100 text-white"
                      style={{ backgroundColor: "#dc3545" }}
                      onClick={stopRecording}
                    >
                      ⏹ Stop Recording
                    </button>
                  )}
                </div>

                {file && (
                  <div className="alert alert-light border mt-3 mb-3">
                    <strong>Chosen File:</strong> {file.name}
                    <br />
                    <small className="text-muted">
                      Type: {file.type || "Unknown"}
                    </small>
                  </div>
                )}

                {audioURL && (
                  <div className="mb-3">
                    <label className="form-label fw-bold">Audio Preview</label>
                    <audio controls className="w-100" src={audioURL}>
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn w-100 text-white mt-3"
                  style={{ backgroundColor: "#ff3f84" }}
                  disabled={loading || recording}
                >
                  {loading ? "Analyzing..." : "Upload & Analyze"}
                </button>
              </form>

              {result && (
                <div className="mt-4 p-3 rounded bg-light">
                  <h5 className="text-center mb-3">Result</h5>

                  <p>
                    <strong>Emotion:</strong> {result.emotion}
                  </p>

                  <p>
                    <strong>Stress Level:</strong> {result.stress_level}
                  </p>

                  <p>
                    <strong>Confidence:</strong>{" "}
                    {result.confidence?.toFixed(2)}%
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentalHealth;
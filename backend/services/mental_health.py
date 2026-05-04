import torch
import numpy as np
import librosa
import pickle
import os
from pathlib import Path
import torch.nn as nn

# =====================
# CONFIG
# =====================
MODEL_PATH = Path("./ai-models/cnn_lstm_emotion_model.pth")
MEAN_PATH = Path("./ai-models/mean.npy")
STD_PATH = Path("./ai-models/std.npy")
LABEL_ENCODER_PATH = Path("./ai-models/label_encoder.pkl")

SAMPLE_RATE = 22050
MAX_PAD_LEN = 130
N_MELS = 128

stress_map = {
    "neutral": "Low Stress",
    "happy": "Low Stress",
    "sad": "Moderate Stress",
    "disgust": "Moderate Stress",
    "angry": "High Stress",
    "fear": "High Stress"
}

# =====================
# MODEL
# =====================
class CNN_LSTM_Model(nn.Module):
    def __init__(self, num_classes=6):
        super().__init__()
        self.cnn = nn.Sequential(
            nn.Conv2d(1, 32, 3, padding=1),
            nn.BatchNorm2d(32),
            nn.ReLU(),
            nn.MaxPool2d(2),

            nn.Conv2d(32, 64, 3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(),
            nn.MaxPool2d(2),

            nn.Dropout(0.3)
        )

        self.lstm = nn.LSTM(
            input_size=64 * 32,
            hidden_size=128,
            batch_first=True
        )

        self.dropout = nn.Dropout(0.5)
        self.fc = nn.Linear(128, num_classes)

    def forward(self, x):
        x = self.cnn(x)
        b, c, h, w = x.size()

        x = x.permute(0, 2, 1, 3).contiguous()
        x = x.view(b, h, c * w)

        x, _ = self.lstm(x)
        x = x[:, -1, :]
        x = self.dropout(x)
        return self.fc(x)


# =====================
# LOAD ONCE (IMPORTANT)
# =====================
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

with open(LABEL_ENCODER_PATH, "rb") as f:
    label_encoder = pickle.load(f)

mean = np.load(MEAN_PATH)
std = np.load(STD_PATH)

model = CNN_LSTM_Model(num_classes=len(label_encoder.classes_)).to(device)
model.load_state_dict(torch.load(MODEL_PATH, map_location=device))
model.eval()


def extract_features(file_path: str):
    try:
        # 🔹 Load audio safely
        audio, sr = librosa.load(
            file_path,
            sr=SAMPLE_RATE,
            duration=3,
            mono=True
        )

        # 🚨 Check empty audio
        if audio is None or len(audio) == 0:
            raise ValueError("Audio file is empty or unreadable")

        # 🔹 Normalize audio (prevents NaNs)
        audio = librosa.util.normalize(audio)

        # 🔹 Generate mel spectrogram
        mel = librosa.feature.melspectrogram(
            y=audio,
            sr=sr,
            n_fft=2048,
            hop_length=512,
            n_mels=N_MELS
        )

        # 🚨 Check mel output
        if mel is None or mel.size == 0:
            raise ValueError("Mel spectrogram extraction failed")

        mel_db = librosa.power_to_db(mel, ref=np.max).T

        # 🔹 Pad / Trim safely
        if mel_db.shape[0] < MAX_PAD_LEN:
            pad = MAX_PAD_LEN - mel_db.shape[0]
            mel_db = np.pad(mel_db, ((0, pad), (0, 0)), mode="constant")
        else:
            mel_db = mel_db[:MAX_PAD_LEN]

        return mel_db

    except Exception as e:
        import traceback
        print("ERROR in extract_features():")
        print(traceback.format_exc())
        raise ValueError(f"Feature extraction failed: {str(e)}")


def predict_emotion(file_path: str):
    features = extract_features(file_path)
    features = (features - mean) / std

    x = torch.tensor(features, dtype=torch.float32)\
            .unsqueeze(0).unsqueeze(0)\
            .to(device)
    

    with torch.no_grad():
        out = model(x)
        probs = torch.softmax(out, dim=1)

    pred = torch.argmax(probs, dim=1).item()
    confidence = probs[0][pred].item()

    emotion = label_encoder.inverse_transform([pred])[0]

    return {
        "emotion": emotion,
        "stress_level": stress_map.get(emotion, "Unknown"),
        "confidence": round(confidence * 100, 2)
    }
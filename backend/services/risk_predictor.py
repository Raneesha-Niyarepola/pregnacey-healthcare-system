
import pandas as pd
import pickle

# =========================
# Load saved files
# =========================
with open("./ai-models/best_maternal_risk_model.pkl", "rb") as file:
    model = pickle.load(file)

with open("./ai-models/risk_label_encoder.pkl", "rb") as file:
    label_encoder = pickle.load(file)

with open("./ai-models/feature_columns.pkl", "rb") as file:
    feature_columns = pickle.load(file)


def predict_risk_level(age, systolic_bp, diastolic_bp, bs, body_temp, heart_rate):
    # Create input dataframe
    input_data = pd.DataFrame([{
        "Age": age,
        "SystolicBP": systolic_bp,
        "DiastolicBP": diastolic_bp,
        "BS": bs,
        "BodyTemp": body_temp,
        "HeartRate": heart_rate
    }])

    # Feature engineering same as training code
    input_data["PulsePressure"] = input_data["SystolicBP"] - \
        input_data["DiastolicBP"]
    input_data["MeanBP"] = (input_data["SystolicBP"] + 2 *
                            input_data["DiastolicBP"]) / 3
    input_data["BP_Ratio"] = input_data["SystolicBP"] / \
        input_data["DiastolicBP"]

    input_data["RiskIndex"] = input_data["BS"] * input_data["MeanBP"]
    input_data["RiskIndex2"] = input_data["Age"] * input_data["BS"]
    input_data["BP_Severity"] = input_data["SystolicBP"] - 120
    input_data["Interaction"] = input_data["BS"] * input_data["SystolicBP"]

    input_data["High_BS"] = (input_data["BS"] >= 7).astype(int)
    input_data["High_BP"] = (input_data["SystolicBP"] >= 140).astype(int)
    input_data["Age_Risk"] = (input_data["Age"] > 35).astype(int)
    input_data["High_Risk_Flag"] = (
        (input_data["BS"] >= 7) & (input_data["SystolicBP"] >= 140)
    ).astype(int)

    input_data["Risk_Score"] = (
        input_data["BS"] * 0.5 +
        input_data["SystolicBP"] * 0.3 +
        input_data["Age"] * 0.2
    )

    input_data["BP_Category"] = pd.cut(
        input_data["SystolicBP"],
        bins=[0, 120, 140, 300],
        labels=[0, 1, 2]
    ).astype(int)

    # Arrange columns same as training
    input_data = input_data[feature_columns]

    # Make prediction
    prediction = model.predict(input_data)
    risk_level = label_encoder.inverse_transform(prediction)[0]

    return risk_level
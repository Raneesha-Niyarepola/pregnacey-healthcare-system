
import pandas as pd
import joblib

# Load model package
package = joblib.load("./ai-models/postpartum_model_package.pkl")

model = package["model"]
age_mapping = package["age_mapping"]
answer_mapping = package["answer_mapping"]


def clean_answer(value):
    return str(value).strip().lower()


def predict_postpartum_risk(
    age,
    feeling_sad_or_tearful,
    irritable_towards_baby_partner,
    trouble_sleeping_at_night,
    problems_concentrating,
    overeating_or_loss_of_appetite,
    feeling_anxious,
    feeling_of_guilt,
    problems_bonding_with_baby,
    suicide_attempt
):

    # Clean age value
    age = str(age).strip().replace(" ", "")

    # Encode age
    if age not in age_mapping:
        return "Invalid age range"

    encoded_age = age_mapping[age]
    

    # Encode answers
    answers = [
        feeling_sad_or_tearful,
        irritable_towards_baby_partner,
        trouble_sleeping_at_night,
        problems_concentrating,
        overeating_or_loss_of_appetite,
        feeling_anxious,
        feeling_of_guilt,
        problems_bonding_with_baby,
        suicide_attempt
    ]

    encoded_answers = []

    for answer in answers:
        answer = clean_answer(answer)

        if answer not in answer_mapping:
            return "Invalid answer. Use yes, no, or sometimes"

        encoded_answers.append(answer_mapping[answer])

    # Create input dataframe in the same order as training
    input_data = pd.DataFrame([{
        "Age": encoded_age,
        "Feeling sad or Tearful": encoded_answers[0],
        "Irritable towards baby & partner": encoded_answers[1],
        "Trouble sleeping at night": encoded_answers[2],
        "Problems concentrating or making decision": encoded_answers[3],
        "Overeating or loss of appetite": encoded_answers[4],
        "Feeling anxious": encoded_answers[5],
        "Feeling of guilt": encoded_answers[6],
        "Problems of bonding with baby": encoded_answers[7],
        "Suicide attempt": encoded_answers[8]
    }])

    # Predict
    prediction = model.predict(input_data)[0]

    risk_labels = {
        0: "Low Risk",
        1: "Medium Risk",
        2: "High Risk"
    }

    return risk_labels.get(prediction, "Unknown Risk")
import numpy as np
from .model_loader import get_model
from utils.preprocess import preprocess_image


def predict_image(file):
    model = get_model()

    img = preprocess_image(file)

    predictions = model.predict(img)

    class_index = int(np.argmax(predictions))
    confidence = float(np.max(predictions))

    class_names = ["abdomen", "head", "heart"]

    return {
        "class_index": class_index,
        "prediction": class_names[class_index],
        "confidence": confidence
    }

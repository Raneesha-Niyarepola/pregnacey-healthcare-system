import tensorflow as tf

model = None

def get_model():
    global model
    if model is None:
        model = tf.keras.models.load_model("./ai-models/best_ultrasound_model.keras")
    return model
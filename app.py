from flask import Flask, request, jsonify
from tensorflow.keras.applications.mobilenet_v2 import MobileNetV2, preprocess_input
from tensorflow.keras.preprocessing import image
import numpy as np
import os

app = Flask(__name__)

# โหลดโมเดล
model = MobileNetV2(weights="imagenet")

@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image"}), 400

    img_file = request.files["image"]
    img_path = "temp.jpg"
    img_file.save(img_path)

    # เตรียมรูป
    img = image.load_img(img_path, target_size=(224, 224))
    x = image.img_to_array(img)
    x = np.expand_dims(x, axis=0)
    x = preprocess_input(x)

    preds = model.predict(x)

    # mock ความสุก (สมมติ)
    ripeness_percent = int(np.random.randint(60, 90))
    days_to_full = 100 - ripeness_percent

    os.remove(img_path)

    return jsonify({
        "ripeness_percent": ripeness_percent,
        "days_to_full_ripeness": days_to_full
    })

if __name__ == "__main__":
    app.run(port=5000)

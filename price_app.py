from flask import Flask, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

model = joblib.load("price_model.pkl")

@app.route("/predict-price", methods=["POST"])
def predict_price():
    data = request.json
    current_day = data["current_day"]

    # ทำนายราคา 7 วันข้างหน้า
    future_days = np.array(
        [[current_day + i] for i in range(1, 8)]
    )

    prices = model.predict(future_days)

    best_day_index = prices.argmax()

    return jsonify({
        "predicted_prices": prices.tolist(),
        "best_day": int(best_day_index + 1),
        "best_price": float(prices[best_day_index])
    })

if __name__ == "__main__":
    app.run(port=5001)

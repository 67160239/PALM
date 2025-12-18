import pandas as pd
import xgboost as xgb
import joblib

# โหลดข้อมูล
df = pd.read_csv("data.csv")

X = df[["day"]]
y = df["oil_price"]

# สร้างโมเดล
model = xgb.XGBRegressor(
    n_estimators=100,
    learning_rate=0.1,
    max_depth=3
)

model.fit(X, y)

# บันทึกโมเดล
joblib.dump(model, "price_model.pkl")

print("✅ Train XGBoost เสร็จแล้ว")

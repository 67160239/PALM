import pandas as pd
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error
import joblib

df = pd.read_csv("Data.csv")

# แปลง Month เป็น datetime
df["Month"] = pd.to_datetime(df["Month"], format="%b-%y")

# เปลี่ยนชื่อ column ให้เขียนง่าย
df.rename(columns={"Palm-oil": "price"}, inplace=True)

df["year"] = df["Month"].dt.year
df["month"] = df["Month"].dt.month

df["lag_1"] = df["price"].shift(1)   # เดือนที่แล้ว
df["lag_3"] = df["price"].shift(3)   # 3 เดือนก่อน
df["lag_6"] = df["price"].shift(6)   # 6 เดือนก่อน
df["lag_12"] = df["price"].shift(12) # ปีที่แล้ว

df["rolling_3"] = df["price"].rolling(3).mean()
df["rolling_6"] = df["price"].rolling(6).mean()
df["rolling_12"] = df["price"].rolling(12).mean()

df.dropna(inplace=True)

X = df.drop(["Month", "price"], axis=1)
y = df["price"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, shuffle=False
)

model = xgb.XGBRegressor(
    n_estimators=500,
    learning_rate=0.03,
    max_depth=4,
    subsample=0.8,
    colsample_bytree=0.8,
    objective="reg:squarederror",
    random_state=42
)

model.fit(X_train, y_train)


preds = model.predict(X_test)
mae = mean_absolute_error(y_test, preds)
print("MAE:", round(mae, 2))

joblib.dump(model, "xgb_palm_monthly.pkl")
print("Model saved!")


def predict_next_months(last_row, months=7):
    preds = []
    current = last_row.copy()

    for _ in range(months):
        p = model.predict(pd.DataFrame([current]))[0]
        p = round(float(p), 2)
        preds.append(p)

        # update lag
        current["lag_12"] = current["lag_6"]
        current["lag_6"] = current["lag_3"]
        current["lag_3"] = current["lag_1"]
        current["lag_1"] = p

        current["rolling_3"] = (current["rolling_3"] * 2 + p) / 3
        current["rolling_6"] = (current["rolling_6"] * 5 + p) / 6
        current["rolling_12"] = (current["rolling_12"] * 11 + p) / 12

    return preds

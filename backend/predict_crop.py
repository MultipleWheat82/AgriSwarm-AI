import joblib
import pandas as pd


# Load the trained model
model = joblib.load(
    "backend/models/crop_recommendation_model.joblib"
)


# Enter sample agricultural conditions
input_data = pd.DataFrame([{
    "N": 90,
    "P": 42,
    "K": 43,
    "temperature": 20.87,
    "humidity": 82.00,
    "ph": 6.50,
    "rainfall": 202.93
}])


# Predict the suitable crop
# Get prediction probabilities
probabilities = model.predict_proba(input_data)[0]

# Get the indices of the top 3 predictions
top_3_indices = probabilities.argsort()[-3:][::-1]

print("\nTop 3 Crop Predictions:")

for index in top_3_indices:
    crop = model.classes_[index]
    probability = probabilities[index] * 100

    print(f"{crop}: {probability:.2f}%")
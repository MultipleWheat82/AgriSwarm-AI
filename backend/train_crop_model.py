import matplotlib.pyplot as plt
import joblib
from sklearn.model_selection import cross_val_score
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix


# Load dataset
data = pd.read_csv("backend/datasets/crop_recommendation.csv")


# Separate input features and target
X = data.drop("label", axis=1)
y = data["label"]


# Split dataset into training and testing data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


# Create the machine learning model
model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)


# Train the model
model.fit(X_train, y_train)


# Make predictions
predictions = model.predict(X_test)


# Evaluate the model
accuracy = accuracy_score(y_test, predictions)

print("Model training completed!")
print("\nAccuracy:", accuracy)

print("\nClassification Report:")
print(classification_report(y_test, predictions))
# Generate confusion matrix
cm = confusion_matrix(y_test, predictions)

print("\nConfusion Matrix:")
print(cm)
plt.figure(figsize=(12, 10))
plt.imshow(cm, interpolation="nearest", cmap="Blues")
plt.colorbar()
classes = model.classes_
for i in range(len(classes)):
    for j in range(len(classes)):
        plt.text(j, i, cm[i, j], ha="center", va="center", color="red" if cm[i, j] < 10 else "white")


plt.xticks(range(len(classes)), classes, rotation=90)
plt.yticks(range(len(classes)), classes)

plt.xlabel("Predicted Crop")
plt.ylabel("Actual Crop")
plt.title("Crop Recommendation - Confusion Matrix")

plt.tight_layout()
plt.savefig("backend/evaluation/confusion_matrix.png", dpi=300, bbox_inches="tight")
plt.show()
# Perform 5-fold cross-validation
cv_scores = cross_val_score(
    model,
    X,
    y,
    cv=5,
    scoring="accuracy"
)

print("\nCross-validation scores:")
print(cv_scores)

print("\nAverage cross-validation accuracy:")
print(cv_scores.mean())

print("\nStandard deviation:")
print(cv_scores.std())
# Train the final model using the complete dataset
model.fit(X, y)

# Save the trained model
joblib.dump(
    model,
    "backend/models/crop_recommendation_model.joblib"
)

print("\nFinal model saved successfully!")
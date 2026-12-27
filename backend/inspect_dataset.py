import pandas as pd

data = pd.read_csv("backend/datasets/crop_recommendation.csv")

print("Dataset loaded successfully!")
print("\nFirst 5 rows:")
print(data.head())

print("\nDataset shape:")
print(data.shape)

print("\nColumn names:")
print(data.columns.tolist())

print("\nMissing values:")
print(data.isnull().sum())
print("\nNumber of unique crops:")
print(data["label"].nunique())

print("\nCrop distribution:")
print(data["label"].value_counts())

print("\nDuplicate rows:")
print(data.duplicated().sum())

print("\nStatistical summary:")
print(data.describe())
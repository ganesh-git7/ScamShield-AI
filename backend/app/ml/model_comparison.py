
import pandas as pd
import joblib

from pathlib import Path
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score
)

# Project paths
ROOT = Path(__file__).resolve().parents[3]

DATA_PATH = ROOT / "backend/data/scam_messages.csv"
LR_PATH = ROOT / "backend/models/scam_model.pkl"
SVM_PATH = ROOT / "backend/models/svm_model.pkl"

# Load dataset
df = pd.read_csv(DATA_PATH)
df = df.dropna(subset=["message", "label"])
df = df.drop_duplicates()

df["label"] = df["label"].str.strip().str.lower()
df = df[df["label"].isin(["scam", "legitimate"])]

X = df["message"].astype(str)
y = df["label"]

# Use the same test split as training
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)

# Load trained models
lr_model = joblib.load(LR_PATH)
svm_model = joblib.load(SVM_PATH)

models = {
    "Logistic Regression": lr_model,
    "SVM": svm_model
}

# Compare models
results = []

for name, model in models.items():

    predictions = model.predict(X_test)

    results.append({
        "Model": name,
        "Accuracy": accuracy_score(y_test, predictions),
        "Precision": precision_score(
            y_test, predictions,
            pos_label="scam", zero_division=0
        ),
        "Recall": recall_score(
            y_test, predictions,
            pos_label="scam", zero_division=0
        ),
        "F1 Score": f1_score(
            y_test, predictions,
            pos_label="scam", zero_division=0
        )
    })

# Display comparison
result_df = pd.DataFrame(results)

print("\nMODEL PERFORMANCE COMPARISON")
print(result_df.to_string(index=False))

print("\nComparison completed!")


import pandas as pd
import joblib

from pathlib import Path
from preprocessing import clean_text

from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# 1. Project paths
ROOT = Path(__file__).resolve().parents[3]

DATA_PATH = ROOT / "backend" / "data" / "scam_messages.csv"
MODEL_PATH = ROOT / "backend" / "models" / "scam_model.pkl"

# 2. Load dataset
print("Loading dataset...")

df = pd.read_csv(DATA_PATH)

# 3. Clean dataset
df = df.dropna(subset=["message", "label"])
df = df.drop_duplicates()

df["message"] = df["message"].astype(str)
df["label"] = df["label"].astype(str).str.strip().str.lower()

df = df[df["label"].isin(["scam", "legitimate"])]

X = df["message"]
y = df["label"]

print("\nDataset information:")
print(y.value_counts())

# 4. Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)

print("\nTraining messages:", len(X_train))
print("Testing messages:", len(X_test))

# 5. Create ML pipeline
model = Pipeline([
    (
        "tfidf",
        TfidfVectorizer(
            preprocessor=clean_text,
            lowercase=False,
            ngram_range=(1, 2)
        )
    ),
    (
        "classifier",
        LogisticRegression(
            max_iter=1000,
            class_weight="balanced",
            random_state=42
        )
    )
])

# 6. Train model
print("\nTraining Logistic Regression...")

model.fit(X_train, y_train)

print("Training completed!")

# 7. Predict test messages
predictions = model.predict(X_test)

# 8. Evaluate model
print("\nAccuracy:")
print(accuracy_score(y_test, predictions))

print("\nClassification Report:")
print(classification_report(
    y_test,
    predictions,
    zero_division=0
))

print("\nConfusion Matrix:")
print(confusion_matrix(
    y_test,
    predictions,
    labels=["scam", "legitimate"]
))

# 9. Save trained model
MODEL_PATH.parent.mkdir(
    parents=True,
    exist_ok=True
)

joblib.dump(model, MODEL_PATH)

print("\nModel saved successfully!")
print("Location:", MODEL_PATH)


import pandas as pd
import joblib

from pathlib import Path
from preprocessing import clean_text

from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC

from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# 1. Project paths
ROOT = Path(__file__).resolve().parents[3]

DATA_PATH = ROOT / "backend" / "data" / "scam_messages.csv"
MODEL_PATH = ROOT / "backend" / "models" / "svm_model.pkl"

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

# 5. Create SVM pipeline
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
        LinearSVC(
            class_weight="balanced",
            random_state=42
        )
    )
])

# 6. Train SVM
print("\nTraining SVM model...")

model.fit(X_train, y_train)

print("SVM training completed!")

# 7. Predict
predictions = model.predict(X_test)

# 8. Evaluate
print("\nSVM Accuracy:")
print(accuracy_score(y_test, predictions))

print("\nSVM Classification Report:")
print(classification_report(
    y_test,
    predictions,
    zero_division=0
))

print("\nSVM Confusion Matrix:")
print(confusion_matrix(
    y_test,
    predictions,
    labels=["scam", "legitimate"]
))

# 9. Save model
MODEL_PATH.parent.mkdir(
    parents=True,
    exist_ok=True
)

joblib.dump(model, MODEL_PATH)

print("\nSVM model saved successfully!")
print("Location:", MODEL_PATH)

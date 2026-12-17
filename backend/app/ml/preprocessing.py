
import re


# Extract URLs from original message
def extract_urls(text):
    pattern = r'https?://[^\s<>"\']+|www\.[^\s<>"\']+'

    urls = re.findall(pattern, text, flags=re.IGNORECASE)

    # Remove common trailing punctuation
    return [
        url.rstrip(".,!?;:)")
        for url in urls
    ]


# Preserve original message and URLs
def preprocess_message(message):

    original_text = message

    urls = extract_urls(original_text)

    # Replace URLs with a token for ML processing
    ml_text = re.sub(
        r'https?://[^\s<>"\']+|www\.[^\s<>"\']+',
        ' URL ',
        original_text,
        flags=re.IGNORECASE
    )

    ml_text = ml_text.lower()

    # Remove special characters but preserve words
    ml_text = re.sub(r'[^a-z0-9\s]', ' ', ml_text)

    # Remove extra spaces
    ml_text = re.sub(r'\s+', ' ', ml_text).strip()

    return {
        "original_text": original_text,
        "urls": urls,
        "ml_text": ml_text
    }


# Keep the existing function name for train.py compatibility
def clean_text(text):
    return preprocess_message(text)["ml_text"]


if __name__ == "__main__":

    message = "Congratulations! Click https://example.com NOW!"

    result = preprocess_message(message)

    print("Original:", result["original_text"])
    print("Extracted URLs:", result["urls"])
    print("ML Text:", result["ml_text"])

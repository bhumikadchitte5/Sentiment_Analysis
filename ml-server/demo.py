from transformers import pipeline
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import pandas as pd

# Load the sentiment pipeline
sentiment_pipeline = pipeline("sentiment-analysis", model="nlptown/bert-base-multilingual-uncased-sentiment")

# Test data
test_comments = [
   {"text": "I love this!", "true_label": "positive"},
    {"text": "Worst service ever", "true_label": "negative"},
    {"text": "It was okay, nothing special.", "true_label": "neutral"},
    {"text": "Absolutely fantastic", "true_label": "positive"},
    {"text": "I didn’t like it", "true_label": "negative"},
    {"text": "Not what I expected", "true_label": "neutral"},
    {"text": "Highly recommended", "true_label": "positive"},
    {"text": "Awful experience", "true_label": "negative"},
    {"text": "It was average", "true_label": "neutral"},
    {"text": "Superb quality!", "true_label": "positive"}
]

# Make predictions
predicted_labels = []
true_labels = []

for item in test_comments:
    text = item["text"]
    true_label = item["true_label"]
    try:
        pred = sentiment_pipeline(text[:512])[0]['label']
        if pred in ['1 star', '2 stars']:
            pred_label = 'negative'
        elif pred == '3 stars':
            pred_label = 'neutral'
        else:
            pred_label = 'positive'

        predicted_labels.append(pred_label)
        true_labels.append(true_label)

    except Exception as e:
        print(f"Error: {e}")
        predicted_labels.append('neutral')
        true_labels.append(true_label)

# Print evaluation metrics
accuracy = accuracy_score(true_labels, predicted_labels)
labels = sorted(list(set(true_labels + predicted_labels)))

print("Device set to use CPU")
print("Accuracy (%):", round(accuracy * 100, 2))
print("Classification Report:\n", classification_report(true_labels, predicted_labels))
print("Confusion Matrix:\n", pd.DataFrame(
    confusion_matrix(true_labels, predicted_labels, labels=labels),
    index=labels,
    columns=labels
))

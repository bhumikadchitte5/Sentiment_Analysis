from transformers import AutoTokenizer, AutoModelForSequenceClassification
from torch.nn.functional import softmax
import torch

class EmotionAnalyzer:
    def __init__(self):
        model_name = "bhadresh-savani/distilbert-base-uncased-emotion"
        self.tokenizer = AutoTokenizer.from_pretrained(model_name)
        self.model = AutoModelForSequenceClassification.from_pretrained(model_name)
        self.labels = ['sadness', 'joy', 'love', 'anger', 'fear', 'surprise']

    def predict_emotion(self, text):
        inputs = self.tokenizer(text, return_tensors="pt", truncation=True, padding=True)
        with torch.no_grad():
            logits = self.model(**inputs).logits
        probs = softmax(logits, dim=1)
        max_index = torch.argmax(probs).item()
        predicted_label = self.labels[max_index]
        confidence = probs[0][max_index].item()
        return {"emotion": predicted_label, "confidence": round(confidence, 2)}

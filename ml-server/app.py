from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import pipeline

app = Flask(__name__)
CORS(app)

# 🌐 Multilingual Sentiment Analysis (Post-level)
sentiment_pipeline = pipeline("sentiment-analysis", model="nlptown/bert-base-multilingual-uncased-sentiment")

# English Emotion Analysis (Comment-level or single input)
emotion_pipeline = pipeline("text-classification", model="j-hartmann/emotion-english-distilroberta-base")

# Route: Analyze sentiments from a list of comments (POST-level)
@app.route('/analyze-comments', methods=['POST'])
def analyze_comments():
    comments = request.json.get('comments', [])
    results = {'positive': 0, 'negative': 0, 'neutral': 0, 'labels': []}

    for comment in comments:
        try:
            prediction = sentiment_pipeline(comment[:512])[0]
            label = prediction['label']

            if label in ['1 star', '2 stars']:
                results['negative'] += 1
                results['labels'].append('negative')
            elif label == '3 stars':
                results['neutral'] += 1
                results['labels'].append('neutral')
            else:
                results['positive'] += 1
                results['labels'].append('positive')
        except Exception as e:
            print(f"Error analyzing comment: {e}")
            results['neutral'] += 1
            results['labels'].append('neutral')

    return jsonify(results)

# Route: Analyze emotion from a single comment or post
@app.route('/emotion-analysis', methods=['POST'])
def analyze_emotion():
    data = request.json
    text = data.get('text', '')
    if not text:
        return jsonify({"error": "No text provided"}), 400

    try:
        result = emotion_pipeline(text[:512])[0]
        return jsonify({
            "label": result["label"],
            "score": round(result["score"], 3)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5001)



from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return jsonify({
        "message": "Website Data Extractor Server is Running!",
        "status": "success"
    })

@app.route('/save', methods=['POST'])
def save_data():
    data = request.get_json()
    
    # File ka naam date se banega
    filename = f"website_data_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
    
    with open(filename, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    
    return jsonify({
        "status": "success",
        "message": "Data saved successfully",
        "file": filename,
        "headings": len(data.get('headings', [])),
        "links": len(data.get('links', [])),
        "images": len(data.get('images', []))
    })

if __name__ == '__main__':
    print("Server running on http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
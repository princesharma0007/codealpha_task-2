
import os
import requests
from flask import Flask, jsonify, render_template, request
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.config["JSON_AS_ASCII"] = False

DEEPL_API_URL = "https://api-free.deepl.com/v2/translate"


@app.get("/")
def home():
    return render_template("index.html")


@app.post("/translate")
def translate():
    data = request.get_json(silent=True) or {}
    text = (data.get("text") or "").strip()
    source = (data.get("source") or "auto").strip()
    target = (data.get("target") or "").strip()

    if not text:
        return jsonify({"error": "Please enter some text to translate."}), 400

    if len(text) > 5000:
        return jsonify({"error": "Please keep the text under 5,000 characters."}), 400

    if not target:
        return jsonify({"error": "Please select a target language."}), 400

    if source != "auto" and source.upper() == target.upper():
        return jsonify({"error": "Source and target languages must be different."}), 400

    api_key = os.getenv("DEEPL_API_KEY")

    if not api_key:
        return jsonify({
            "error": "DeepL API key is not configured. Add DEEPL_API_KEY to your .env file."
        }), 503

    payload = {
        "text": [text],
        "target_lang": target.upper()
    }

    if source.lower() != "auto":
        payload["source_lang"] = source.upper()

    try:
        response = requests.post(
            DEEPL_API_URL,
            headers={
                "Authorization": f"DeepL-Auth-Key {api_key}"
            },
            data=payload,
            timeout=20
        )

        result = response.json()

        if not response.ok:
            message = result.get("message", "Translation service returned an error.")

            if "message" not in result:
                message = result.get("detail", message)

            return jsonify({"error": message}), response.status_code

        translation = result["translations"][0]

        return jsonify({
            "translatedText": translation.get("text", ""),
            "detectedSourceLanguage": translation.get("detected_source_language")
        })

    except requests.Timeout:
        return jsonify({
            "error": "The translation service took too long. Please try again."
        }), 504

    except requests.RequestException:
        return jsonify({
            "error": "Could not connect to DeepL. Check your internet connection."
        }), 502

    except (KeyError, IndexError, ValueError):
        return jsonify({
            "error": "Unexpected response from the translation service."
        }), 502


if __name__ == "__main__":
    app.run(debug=os.getenv("FLASK_DEBUG", "false").lower() == "true")

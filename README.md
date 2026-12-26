# LinguaFlow — Language Translation Tool

A responsive language translation web app built for the CodeAlpha Internship Project. It uses Flask on the backend and the Google Cloud Translation API for real translations.

## Features

- Text input with a 5,000-character limit and live character counter
- Source and target language selectors
- Automatic source-language detection
- Swap languages
- Google Cloud Translation API integration (credentials stay on the server)
- Copy translated text
- Text-to-speech using the browser Web Speech API
- Loading state and clear error messages
- Responsive desktop and mobile layout

## Tech stack

- Python + Flask
- HTML, CSS, JavaScript
- Google Cloud Translation API v2
- Browser Clipboard API and Web Speech API
- Lucide icons

## Requirements

- Python 3.9 or newer
- A Google Cloud account
- Cloud Translation API enabled in a Google Cloud project
- An API key with access to the Cloud Translation API
- Billing enabled for the Google Cloud project (Google may charge for API usage)

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/LinguaFlow.git
cd LinguaFlow
```

### 2. Create and activate a virtual environment

macOS / Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Windows:

```powershell
py -m venv .venv
.venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Google Cloud credentials

1. Open the [Google Cloud Console](https://console.cloud.google.com/).
2. Select or create a project.
3. Enable **Cloud Translation API**.
4. Create an API key under APIs & Services → Credentials.
5. Restrict the key to the Cloud Translation API and, where practical, restrict its usage.
6. Copy `.env.example` to a new file named `.env`.
7. Add your API key to `.env`:

```env
GOOGLE_TRANSLATE_API_KEY=your_actual_api_key
FLASK_DEBUG=true
```

Never commit `.env` or expose the API key in frontend JavaScript. The `.gitignore` file already excludes `.env`.

### 5. Run the application

```bash
python app.py
```

Open **http://127.0.0.1:5000** in your browser.

## API endpoint

### `POST /translate`

Request:

```json
{
  "text": "Hello, how are you?",
  "source": "auto",
  "target": "hi"
}
```

Use `"auto"` for automatic source-language detection. Otherwise, provide a supported language code such as `"en"` or `"fr"`.

Successful response:

```json
{
  "translatedText": "नमस्ते, आप कैसे हैं?",
  "detectedSourceLanguage": "en"
}
```

Error responses contain an `error` message and an appropriate HTTP status code.

## Project structure

```text
LinguaFlow/
├── app.py
├── requirements.txt
├── .env.example
├── .gitignore
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```

## GitHub publishing

After creating an empty GitHub repository named `LinguaFlow`, run:

```bash
git init
git add .
git commit -m "Build LinguaFlow language translation tool"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/LinguaFlow.git
git push -u origin main
```

Before pushing, verify that `.env` is not tracked:

```bash
git status
```

## Notes

- Real translation requires a valid Google Cloud API key and an enabled billing account.
- The app does not include a fake or offline translation fallback.
- Text-to-speech voices depend on the languages and voices installed in the user's browser or operating system.
- The app limits each request to 5,000 characters to keep requests manageable. Check current Google Cloud quotas and pricing before production use.
# codealpha_task-2

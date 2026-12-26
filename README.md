# LinguaFlow — Language Translation Tool

**LinguaFlow** is a responsive web-based language translation application developed as part of the **CodeAlpha Internship Program**. It allows users to translate text between multiple languages using the DeepL Translation API.

The application provides a simple interface for translating text, detecting the source language automatically, copying translated results, and listening to translations using browser text-to-speech functionality.

## Features

- **Text Translation:** Translate text between supported languages.
- **Automatic Language Detection:** Automatically detect the source language.
- **Multiple Language Support:** Select source and target languages.
- **Language Swap:** Quickly switch source and target languages.
- **Character Counter:** Live character counter with a 5,000-character limit.
- **Copy Translation:** Copy translated text with one click.
- **Text-to-Speech:** Listen to translated text using the browser Web Speech API.
- **Loading Indicator:** Visual feedback while translation is processing.
- **Error Handling:** Clear error messages for failed requests.
- **Responsive Design:** Works on desktop and mobile devices.

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web application framework |
| DeepL API | Language translation |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend interactions |
| Requests | API communication |
| Python-dotenv | Environment variable management |
| Clipboard API | Copy translated text |
| Web Speech API | Text-to-speech |
| Lucide Icons | Interface icons |

## Project Structure

```text
LinguaFlow/
│
├── app.py
├── requirements.txt
├── .env.example
├── .gitignore
├── README.md
│
├── templates/
│   └── index.html
│
└── static/
    ├── css/
    │   └── style.css
    │
    └── js/
        └── app.js
```

## Requirements

- Python 3.9 or newer
- DeepL API account
- DeepL API authentication key
- Internet connection

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/LinguaFlow.git
cd LinguaFlow
```

### 2. Create a Virtual Environment

**macOS / Linux**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

**Windows**

```powershell
py -m venv .venv
.venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory of the project.

Add your DeepL API credentials:

```env
DEEPL_API_KEY=your_deepl_api_key
DEEPL_API_URL=https://api-free.deepl.com
FLASK_DEBUG=true
```

Replace `your_deepl_api_key` with your actual DeepL API key.

**Important:** Never upload your `.env` file or expose your API key in frontend JavaScript or public repositories. The `.gitignore` file excludes `.env`.

### 5. Run the Application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

LinguaFlow is now ready to use.

## API Endpoint

### POST `/translate`

The application uses a Flask REST endpoint to process translation requests.

**Example Request:**

```json
{
  "text": "Hello, how are you?",
  "source": "auto",
  "target": "HI"
}
```

- `text`: Text to translate.
- `source`: Source language code. Use `auto` for automatic detection.
- `target`: Target language code supported by DeepL.

**Example Successful Response:**

```json
{
  "translatedText": "नमस्ते, आप कैसे हैं?",
  "detectedSourceLanguage": "EN"
}
```

Error responses return an appropriate HTTP status code along with an error message.

## How It Works

1. The user enters text into the translation interface.
2. The user selects the source and target languages.
3. JavaScript sends the translation request to the Flask backend.
4. Flask validates the input and securely retrieves the API key from environment variables.
5. The backend sends the request to the DeepL Translation API.
6. DeepL processes the text and returns the translated result.
7. Flask sends the result back to the frontend.
8. The translated text is displayed to the user.

## Security and Error Handling

- API credentials are stored in environment variables.
- API requests are processed through the backend.
- Input validation prevents empty or oversized requests.
- Request timeouts prevent the application from waiting indefinitely.
- API errors and connection failures are handled with meaningful messages.

## Future Improvements

- Add more translation providers.
- Add translation history.
- Support document translation.
- Add voice input using speech recognition.
- Improve language selection and search.
- Add user accounts and saved translations.

## Internship Project

**Project Name:** Language Translation Tool

**Project:** CodeAlpha Internship — Task 2

**Developer:** Prince Sharma

**GitHub:** [Add your repository link here]

---

*LinguaFlow — Breaking language barriers through technology.*

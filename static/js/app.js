const languages = [
  ["ar", "Arabic"], ["bn", "Bengali"], ["zh-CN", "Chinese (Simplified)"],
  ["zh-TW", "Chinese (Traditional)"], ["cs", "Czech"], ["da", "Danish"],
  ["nl", "Dutch"], ["en", "English"], ["fi", "Finnish"], ["fr", "French"],
  ["de", "German"], ["el", "Greek"], ["gu", "Gujarati"], ["he", "Hebrew"],
  ["hi", "Hindi"], ["hu", "Hungarian"], ["id", "Indonesian"], ["it", "Italian"],
  ["ja", "Japanese"], ["kn", "Kannada"], ["ko", "Korean"], ["ml", "Malayalam"],
  ["mr", "Marathi"], ["ne", "Nepali"], ["no", "Norwegian"], ["fa", "Persian"],
  ["pl", "Polish"], ["pt", "Portuguese"], ["pa", "Punjabi"], ["ro", "Romanian"],
  ["ru", "Russian"], ["es", "Spanish"], ["sv", "Swedish"], ["ta", "Tamil"],
  ["te", "Telugu"], ["th", "Thai"], ["tr", "Turkish"], ["uk", "Ukrainian"],
  ["ur", "Urdu"], ["vi", "Vietnamese"]
];

const sourceSelect = document.getElementById("source-language");
const targetSelect = document.getElementById("target-language");
const sourceText = document.getElementById("source-text");
const translatedText = document.getElementById("translated-text");
const translateButton = document.getElementById("translate-button");
const errorMessage = document.getElementById("error-message");
const outputStatus = document.getElementById("output-status");
const copyButton = document.getElementById("copy-button");
const speakButton = document.getElementById("speak-button");
const detectedLanguage = document.getElementById("detected-language");
const charCount = document.getElementById("char-count");

languages.forEach(([code, name]) => {
  sourceSelect.add(new Option(name, code));
  targetSelect.add(new Option(name, code));
});
sourceSelect.value = "auto";
targetSelect.value = "hi";

sourceText.addEventListener("input", () => {
  charCount.textContent = `${sourceText.value.length.toLocaleString()} / 5,000`;
});

document.getElementById("clear-button").addEventListener("click", () => {
  sourceText.value = "";
  charCount.textContent = "0 / 5,000";
  sourceText.focus();
  errorMessage.textContent = "";
});

document.getElementById("swap-button").addEventListener("click", () => {
  if (sourceSelect.value === "auto") {
    errorMessage.textContent = "Choose a source language before swapping.";
    return;
  }
  const oldSource = sourceSelect.value;
  sourceSelect.value = targetSelect.value;
  targetSelect.value = oldSource;
  if (translatedText.classList.contains("has-result")) {
    const oldText = sourceText.value;
    sourceText.value = translatedText.textContent;
    translatedText.textContent = oldText || "Your translation will appear here.";
    translatedText.classList.toggle("has-result", Boolean(oldText));
    copyButton.disabled = !oldText;
    speakButton.disabled = !oldText;
  }
  errorMessage.textContent = "";
});

translateButton.addEventListener("click", translate);
sourceText.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") translate();
});

async function translate() {
  const text = sourceText.value.trim();
  const source = sourceSelect.value;
  const target = targetSelect.value;
  errorMessage.textContent = "";
  detectedLanguage.textContent = "";

  if (!text) {
    errorMessage.textContent = "Please enter text to translate.";
    sourceText.focus();
    return;
  }
  if (source !== "auto" && source === target) {
    errorMessage.textContent = "Choose two different languages.";
    return;
  }

  setLoading(true);
  outputStatus.textContent = "Translating...";
  translatedText.textContent = "Working on your translation...";
  translatedText.classList.remove("has-result");

  try {
    const response = await fetch("/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, source, target })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Translation failed. Please try again.");

    translatedText.textContent = result.translatedText;
    translatedText.classList.add("has-result");
    outputStatus.textContent = "Translation complete";
    copyButton.disabled = !result.translatedText;
    speakButton.disabled = !result.translatedText;

    if (source === "auto" && result.detectedSourceLanguage) {
      const detected = languages.find(([code]) => code === result.detectedSourceLanguage);
      detectedLanguage.textContent = `Detected: ${detected ? detected[1] : result.detectedSourceLanguage}`;
    }
  } catch (error) {
    translatedText.textContent = "Your translation will appear here.";
    outputStatus.textContent = "Unable to translate";
    errorMessage.textContent = error.message;
    copyButton.disabled = true;
    speakButton.disabled = true;
  } finally {
    setLoading(false);
  }
}

function setLoading(isLoading) {
  translateButton.disabled = isLoading;
  translateButton.classList.toggle("loading", isLoading);
  translateButton.querySelector(".button-label").textContent = isLoading ? "Translating..." : "Translate text";
}

copyButton.addEventListener("click", async () => {
  const text = translatedText.textContent;
  try {
    await navigator.clipboard.writeText(text);
    outputStatus.textContent = "Copied to clipboard";
    setTimeout(() => {
      if (outputStatus.textContent === "Copied to clipboard") outputStatus.textContent = "Translation complete";
    }, 1600);
  } catch {
    errorMessage.textContent = "Clipboard access failed. Select and copy the text manually.";
  }
});

speakButton.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    errorMessage.textContent = "Text-to-speech is not supported in this browser.";
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(translatedText.textContent);
  utterance.lang = targetSelect.value;
  window.speechSynthesis.speak(utterance);
});

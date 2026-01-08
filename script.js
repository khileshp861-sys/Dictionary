const input = document.getElementById("wordInput");
const searchBtn = document.getElementById("searchBtn");
const error = document.getElementById("error");

const wordEl = document.getElementById("word");
const phoneticEl = document.getElementById("phonetic");
const partOfSpeechEl = document.getElementById("partOfSpeech");
const meaningEl = document.getElementById("meaning");
const exampleEl = document.getElementById("example");
const audioBtn = document.getElementById("audioBtn");

let audio = null;

async function searchWord() {
  const word = input.value.trim();
  error.textContent = "";

  if (!word) {
    error.textContent = "Please enter a word.";
    return;
  }

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!res.ok) throw new Error("Not Found");

    const data = await res.json();
    const entry = data[0];
    const meaningData = entry.meanings[0];
    const definition = meaningData.definitions[0];

    wordEl.textContent = entry.word;
    phoneticEl.textContent = entry.phonetic || "Phonetic not available";
    partOfSpeechEl.textContent = meaningData.partOfSpeech;
    meaningEl.textContent = definition.definition;
    exampleEl.textContent = definition.example || "Example not available";

    const audioSrc = entry.phonetics.find(p => p.audio)?.audio;
    if (audioSrc) {
      audio = new Audio(audioSrc);
      audioBtn.style.display = "inline-block";
    } else {
      audioBtn.style.display = "none";
    }

  } catch {
    error.textContent = "Word not found. Please try another word.";
  }
}

searchBtn.addEventListener("click", searchWord);

input.addEventListener("keydown", e => {
  if (e.key === "Enter") searchWord();
});

audioBtn.addEventListener("click", () => {
  if (audio) audio.play();
});

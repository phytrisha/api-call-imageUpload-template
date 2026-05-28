// API_KEY und BASE_URL werden von server.js aus der .env-Datei hier vorangestellt

// Vordefinierter Analyse-Prompt – hier anpassen
const PROMPT = "Analyze this image in detail. Describe what you see, including objects, colors, composition, and any notable elements.";

// Vorschaubild im Browser anzeigen, sobald eine Datei ausgewählt wird
function previewImage() {
  const file = document.getElementById("imageInput").files[0];
  const preview = document.getElementById("preview");
  if (!file) { preview.style.display = "none"; return; }
  preview.src = URL.createObjectURL(file);
  preview.style.display = "block";
}

async function analyze() {
  const output = document.getElementById("output");
  const file = document.getElementById("imageInput").files[0];

  // Abbruch, falls keine Datei ausgewählt wurde
  if (!file) { output.textContent = "Bitte ein Bild auswählen."; return; }

  output.textContent = "Wird analysiert…";

  // Bild als Base64-String einlesen
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = e => resolve(e.target.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  // POST-Anfrage an den Anthropic-kompatiblen Endpunkt, der Bildinhalte unterstützt
  const res = await fetch(`${BASE_URL}/api/tools/coding/v1/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [{
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: file.type, data: base64 } },
          { type: "text", text: PROMPT },
        ],
      }],
    }),
  });

  // Bei HTTP-Fehler Statuscode anzeigen und abbrechen
  if (!res.ok) { output.textContent = `Fehler ${res.status}`; return; }

  // Antwort der API als JSON lesen und den Textinhalt ausgeben
  const data = await res.json();
  output.textContent = data.content?.[0]?.text ?? "[Keine Antwort]";
}

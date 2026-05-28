// API_KEY and BASE_URL are prepended by server.js from the .env file

const PROMPT = "Analyze this image in detail. Describe what you see, including objects, colors, composition, and any notable elements.";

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

  if (!file) { output.textContent = "Please select an image."; return; }

  output.textContent = "Analyzing…";

  // Read image as base64
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = e => resolve(e.target.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  // Use the Anthropic Messages-compatible endpoint – supports vision content blocks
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

  if (!res.ok) { output.textContent = `Error ${res.status}`; return; }

  const data = await res.json();
  output.textContent = data.content?.[0]?.text ?? "[No response]";
}

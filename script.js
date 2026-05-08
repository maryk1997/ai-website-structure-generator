const API_KEY = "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"; // ⚠️ replace after regenerating

async function generateWebsite() {
  const prompt = document.getElementById("prompt").value;
  const output = document.getElementById("output");

  if (!prompt) {
    output.innerText = "⚠️ Please describe your website idea first.";
    return;
  }

  output.innerText = "🤖 AI is designing your SaaS website...";

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "AI Website Generator Studio"
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `
You are a senior product designer + frontend architect.

Convert user ideas into a premium SaaS website blueprint.

Always return:

- Hero Section (UI + text)
- About Section
- Features Section
- Layout structure
- Color palette (HEX codes)
- Typography
- UI style (modern, glassmorphism, minimal, luxury)
- Optional HTML snippet idea

Make it feel like a real startup product.
Be structured and visually clear.
            `
          },
          {
            role: "user",
            content: prompt
          }
        ]
      })
    });

    const data = await response.json();

    const result = data?.choices?.[0]?.message?.content;

    if (!result) {
      output.innerText = "❌ No AI response received.";
      return;
    }

    output.innerText = result;

  } catch (err) {
    output.innerText = "❌ API error. Check key or network.";
    console.error(err);
  }
}
const { Ollama } = require("ollama");

async function test() {
  const ollama = new Ollama();

  const response = await ollama.chat({
    model: "qwen3:8b",
    messages: [
      {
        role: "user",
        content: "Say hello"
      }
    ]
  });

  console.log(response);
}

test();
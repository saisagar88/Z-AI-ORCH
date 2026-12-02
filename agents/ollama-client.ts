
import { ChatOllama } from "@langchain/ollama";

async function main() {
  const model = new ChatOllama({
    model: "llama3.1:8b",
    temperature: 0,
    baseUrl: "http://localhost:11434",
  });

  console.log("Connecting to Ollama...");

  const response = await model.invoke(
    "You are an AI QA Engineer. Explain your role in one sentence."
  );

  console.log("\nAI Response:");
  console.log(response.content);
}

main().catch((error) => {
  console.error("Ollama integration failed:", error);
});

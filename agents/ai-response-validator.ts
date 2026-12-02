
import { ChatOllama } from "@langchain/ollama";

async function main() {
  const model = new ChatOllama({
    model: "llama3.1:8b",
    temperature: 0,
    baseUrl: "http://localhost:11434",
  });

  const prompt = "Generate 5 login test scenarios.";

  console.log("Sending prompt to AI...");

  const response = await model.invoke(prompt);

  const answer = String(response.content).trim();

  console.log("\nAI Response:");
  console.log(answer);

  console.log("\n--- AI Response Validation ---");

  const checks = {
    responseReceived: answer.length > 0,
    responseNotEmpty: answer.trim().length > 0,
    loginRelevance: /login|password|username|credential/i.test(answer),
    containsScenarios: /scenario|test|valid|invalid/i.test(answer),
  };

  for (const [check, passed] of Object.entries(checks)) {
    console.log(`${check}: ${passed ? "PASS" : "FAIL"}`);
  }

  const allPassed = Object.values(checks).every(Boolean);

  console.log(
    `\nFinal Result: ${allPassed ? "PASS" : "FAIL"}`
  );

  if (!allPassed) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error("Validation failed:", error);
  process.exitCode = 1;
});

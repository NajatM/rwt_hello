import Anthropic from "@anthropic-ai/sdk";

const apiKey = process.env.ANTHROPIC_API_KEY;
if (!apiKey) {
  console.error("Missing ANTHROPIC_API_KEY.");
  process.exit(1);
}

const client = new Anthropic({ apiKey });

const message = await client.messages.create({
  model: process.env.MODEL ?? "claude-haiku-5-5",
  max_tokens: 100,
  messages: [{ role: "user", content: "Say hello in one short sentence." }],
});

for (const block of message.content) {
  if (block.type === "text") console.log(block.text);
}
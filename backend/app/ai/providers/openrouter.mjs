import { check } from "../../core/security.mjs";
const env = process.env;
export async function complete(messages, vision = false) {
  const model = vision
    ? env.AI_VISION_MODEL
    : env.AI_AGENT_MODEL || env.AI_DEFAULT_MODEL;
  check(
    model && env.OPENROUTER_API_KEY,
    503,
    "Configure OpenRouter in the backend environment",
  );
  const endpoint = env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1";
  check(
    endpoint === "https://openrouter.ai/api/v1",
    500,
    "Invalid provider URL",
  );
  const response = await fetch(endpoint + "/chat/completions", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + env.OPENROUTER_API_KEY,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(
      Math.min(60000, 1000 * Number(env.AI_TIMEOUT || 30)),
    ),
    body: JSON.stringify({
      model,
      messages,
      temperature: Number(env.AI_TEMPERATURE || 0.3),
      max_tokens: Number(env.AI_MAX_TOKENS || 1200),
      response_format: { type: "json_object" },
    }),
  });
  check(response.ok, 502, "Model request failed");
  try {
    return JSON.parse((await response.json()).choices[0].message.content);
  } catch {
    check(false, 502, "Malformed model output");
  }
}

import "dotenv/config";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, isAbsolute, relative, resolve, sep } from "node:path";
import { createGroq } from "@ai-sdk/groq";
import { generateText } from "ai";

const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
  throw new Error("GROQ_API_KEY must be set in the server environment.");
}

const groq = createGroq({ apiKey });
const distDirectory = resolve("dist");
const maxBodyBytes = 8192;

const systemPrompt = `
Your job is to create a beginner-friendly learning roadmap based on the user's query.

RULES:
1. If the user's query does not contain a clear subject or topic name, politely refuse to generate a roadmap.
2. The roadmap must use simple, friendly, layman-friendly language.
3. Explain steps in a logical learning order, from beginner to advanced.
4. Include at least 5 steps.
5. Return ONLY valid JSON.
6. Do not include Markdown, code fences, or extra text outside JSON.
7. Every JSON key and string value must use double quotes.
8. Do not add trailing commas.
9. Ensure the JSON is syntactically valid.

STRICT JSON FORMAT:
{
  "Greetings": "A friendly welcome note",
  "Title": "Roadmap title",
  "Description": "A short introduction to the roadmap",
  "Steps": [
    {
      "Stepheading": "Step heading",
      "Stepbody": "Simple explanation of what to learn and why",
      "ResourcesName": "Recommended learning resources"
    }
  ]
}

IMPORTANT:
- Include at least 5 steps.
- Each step must have all three properties.
- Keep explanations practical and easy to understand.
- Recommend relevant resources such as documentation, tutorials, and practice platforms.
- Never generate a roadmap if the subject is missing.
`;

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

async function readJsonBody(request) {
  const chunks = [];
  let bytesRead = 0;
  let tooLarge = false;

  for await (const chunk of request) {
    bytesRead += chunk.length;
    if (bytesRead > maxBodyBytes) {
      tooLarge = true;
    } else {
      chunks.push(chunk);
    }
  }

  if (tooLarge) {
    const error = new Error("Request body is too large.");
    error.statusCode = 413;
    throw error;
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Request body must be valid JSON.");
    error.statusCode = 400;
    throw error;
  }
}

function isRoadmap(value) {
  return (
    value &&
    typeof value.Greetings === "string" &&
    typeof value.Title === "string" &&
    typeof value.Description === "string" &&
    Array.isArray(value.Steps) &&
    value.Steps.length >= 5 &&
    value.Steps.every(
      (step) =>
        step &&
        typeof step.Stepheading === "string" &&
        typeof step.Stepbody === "string" &&
        typeof step.ResourcesName === "string",
    )
  );
}

async function handleRoadmap(request, response) {
  let body;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    sendJson(response, error.statusCode || 400, { error: error.message });
    return;
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    sendJson(response, 400, { error: "Request body must be a JSON object." });
    return;
  }
  if (typeof body.question !== "string" || !body.question.trim()) {
    sendJson(response, 400, { error: "Please provide a question." });
    return;
  }
  if (body.question.length > 2000) {
    sendJson(response, 400, { error: "Your question must be 2000 characters or fewer." });
    return;
  }

  try {
    const { text } = await generateText({
      model: groq("openai/gpt-oss-20b"),
      prompt: `${systemPrompt}\n\nUSER QUESTION:\n${body.question.trim()}`,
    });
    const roadmap = JSON.parse(text);

    if (!isRoadmap(roadmap)) {
      sendJson(response, 502, { error: "Ada returned an invalid roadmap. Please try again." });
      return;
    }

    sendJson(response, 200, { roadmap });
  } catch (error) {
    console.error("Groq roadmap request failed:", error);
    sendJson(response, 502, { error: "Ada could not generate a roadmap. Please try again." });
  }
}

async function serveStatic(request, response, pathname) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    sendJson(response, 405, { error: "Method not allowed." });
    return;
  }

  const requestedPath = resolve(distDirectory, `.${pathname}`);
  const relativePath = relative(distDirectory, requestedPath);
  if (
    relativePath === ".." ||
    relativePath.startsWith(`..${sep}`) ||
    isAbsolute(relativePath)
  ) {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  let filePath = requestedPath;
  let content;
  try {
    content = await readFile(filePath);
  } catch {
    filePath = resolve(distDirectory, "index.html");
    try {
      content = await readFile(filePath);
    } catch {
      sendJson(response, 404, { error: "Built frontend not found. Run npm run build first." });
      return;
    }
  }

  const contentTypes = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".ico": "image/x-icon",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
  };
  response.writeHead(200, {
    "Content-Type": contentTypes[extname(filePath).toLowerCase()] || "application/octet-stream",
  });
  response.end(request.method === "HEAD" ? undefined : content);
}

const server = createServer(async (request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    sendJson(response, 400, { error: "Invalid request URL." });
    return;
  }

  if (pathname === "/api/health" && request.method === "GET") {
    sendJson(response, 200, { status: "ok" });
    return;
  }
  if (pathname === "/api/roadmap" && request.method === "POST") {
    await handleRoadmap(request, response);
    return;
  }
  if (pathname.startsWith("/api/")) {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  await serveStatic(request, response, pathname);
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});

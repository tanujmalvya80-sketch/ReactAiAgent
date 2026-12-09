import { createGroq } from '@ai-sdk/groq';
import { generateText } from 'ai';

let apiKey = import.meta.env.VITE_GROQ_API_KEY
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

USER QUESTION:
`;

const Groq = createGroq({
  apiKey: apiKey,
});

export default async function adaAi(question) {
  const { text } = await generateText({
    model: Groq('openai/gpt-oss-20b'),
    prompt:`${systemPrompt} ${question}`,
  });

  return text;
}

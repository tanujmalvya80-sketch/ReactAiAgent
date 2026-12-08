import { createGroq } from '@ai-sdk/groq';
import { generateText } from 'ai';

let apiKey = import.meta.env.VITE_GROQ_API_KEY


const Groq = createGroq({
  apiKey: apiKey,
});

export default async function adaAi(question) {
  const { text } = await generateText({
    model: Groq('openai/gpt-oss-20b'),
    prompt: question,
  });

  return text;
}

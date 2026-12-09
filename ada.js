export default async function adaAi(question) {
  const response = await fetch("/api/roadmap", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Ada could not generate a roadmap.");
  }

  return data.roadmap;
}

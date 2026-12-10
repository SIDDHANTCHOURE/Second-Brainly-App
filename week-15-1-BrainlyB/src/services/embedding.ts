import { VoyageAIClient } from "voyageai";

const voyage = new VoyageAIClient({
  apiKey: process.env.VOYAGE_API_KEY,
  environment: "https://ai.mongodb.com/v1", // Required for Atlas-generated Voyage keys
});

export async function generateEmbedding(
  text: string,
  inputType: "document" | "query" = "document"
): Promise<number[]> {
  const response = await voyage.embed({
    model: "voyage-4-large",
    input: text,
    inputType: inputType,
    outputDimension: 1024,
  });

  const embedding = response.data?.[0]?.embedding;
  if (!embedding) {
    throw new Error("Voyage API returned an empty embedding vector");
  }

  return embedding;
}
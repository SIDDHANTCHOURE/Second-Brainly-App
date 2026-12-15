
import { VoyageAIClient } from "voyageai";
import { checkApiUsageLimit } from "./apiUsageLimit";

// Create Voyage AI client
const voyage = new VoyageAIClient({
  apiKey: process.env.VOYAGE_API_KEY,
  environment: "https://ai.mongodb.com/v1",
});

// Generate embedding from text
export async function generateEmbedding(
  text: string,
  inputType: "document" | "query" = "document"
): Promise<number[]> {

  // Step 1: Check global daily API limit
  await checkApiUsageLimit("voyage");

  // Step 2: Send text to Voyage AI
  const response = await voyage.embed({
    model: "voyage-4-large",
    input: text,
    inputType: inputType,
    outputDimension: 1024,
  });

  // Step 3: Check whether response contains data
  if (!response.data || response.data.length === 0) {
    throw new Error("No embedding data received");
  }

  // Step 4: Get the embedding vector
  const embedding = response.data[0]?.embedding;

  // Step 5: Validate the embedding
  if (!embedding || embedding.length === 0) {
    throw new Error("Embedding vector is empty");
  }

  // Step 6: Return the embedding
  return embedding;
}

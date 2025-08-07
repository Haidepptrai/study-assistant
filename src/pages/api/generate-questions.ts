import type { NextApiRequest, NextApiResponse } from "next";
import ai from "@/libs/genai";
import systemStudyAssistant from "@/constants/systemStudyAssistant";
import { handleBackendError } from "@/utils/handleBackendError";

interface GenerateRequestBody {
  contents: string;
  questionCount: number; // Added the question count to the request body
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { contents, questionCount } = req.body as GenerateRequestBody;

    // Validate the question count (make sure it's a valid number like 5, 10, or 15)
    if (![5, 10, 15].includes(questionCount)) {
      return res.status(400).json({ error: "Invalid number of questions" });
    }

    // Construct a modified prompt that includes the question count
    const modifiedSystemInstruction = `
      Please generate exactly ${questionCount} multiple choice questions based on the following topic:
      ${systemStudyAssistant}

      ${contents}
    `;

    // Make the request to Google GenAI API with the modified system instruction
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        systemInstruction: modifiedSystemInstruction,
      },
    });

    // Send AI response to frontend
    return res.status(200).json(response.text);
  } catch (error) {
    handleBackendError(error, res, "Failed to generate questions");
  }
}

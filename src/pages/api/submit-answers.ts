import { handleBackendError } from "@/utils/handleBackendError";
import type { NextApiRequest, NextApiResponse } from "next";
import systemAnswerFeedbackInstruction from "@/constants/systemAnswerFeedbackInstruction"; // Import new instruction
import ai from "@/libs/genai"; // Assuming you have the AI library for generating feedback

interface SubmitAnswerRequest {
  questions: {
    id: string;
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  }[];
  answers: { [key: string]: number | null };
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { questions, answers }: SubmitAnswerRequest = req.body;

    // Prepare the prompt with system instruction for feedback
    const prompt = `
      ${systemAnswerFeedbackInstruction}

      Questions and Answers:
      ${questions
        .map(
          (q) => `
        - Question: ${q.question}
        - Options: ${q.options.join(", ")}
        - User's Answer: ${
          q.options[answers[q.id] ?? -1] || "No answer selected"
        }
        - Correct Answer: ${q.correctAnswer}
        - Explanation: ${q.explanation}
      `
        )
        .join("\n")}
    `;

    // Generate feedback using the AI model
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemAnswerFeedbackInstruction,
      },
    });

    const results = response.text; // The AI feedback with explanations

    // Respond back with results
    return res.status(200).json({ results });
  } catch (error) {
    handleBackendError(error, res, "Failed to submit answers");
  }
}

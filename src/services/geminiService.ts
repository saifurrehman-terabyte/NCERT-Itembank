import { GoogleGenAI, Type } from "@google/genai";
import { Question, QuestionRequest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateNCERTQuestions(request: QuestionRequest): Promise<Question[]> {
  const prompt = `Generate ${request.count} NCERT-based questions for Grade ${request.grade} ${request.subject}.
  
  Details:
  - Subject: ${request.subject}
  - Grade: ${request.grade}
  - Learning Outcomes: ${request.learningOutcomes}
  - Cognitive Domain: ${request.cognitiveLevel} (TIMSS Framework)
  - Difficulty: ${request.difficulty}
  
  The questions should be age-appropriate for Grade ${request.grade} students following the NCERT curriculum.
  For MCQ questions, provide 4 options.
  Provide a correct answer and a brief explanation for each.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 4 options if it's an MCQ, or empty for descriptive/fill-in-the-blanks if appropriate."
              },
              correctAnswer: { type: Type.STRING },
              explanation: { type: Type.STRING }
            },
            required: ["id", "question", "correctAnswer", "explanation"]
          }
        },
        systemInstruction: "You are an expert NCERT curriculum designer and educator specializing in early childhood education (Grades 1-5). Your goal is to create high-quality, pedagogically sound questions that align strictly with NCERT learning outcomes and TIMSS (Trends in International Mathematics and Science Study) cognitive domains: Knowing, Applying, and Reasoning."
      }
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error generating questions:", error);
    throw error;
  }
}


import { GoogleGenAI, Type } from "@google/genai";
import { ReframingResult, AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getReframing = async (question: string): Promise<ReframingResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user is struggling with this decision: "${question}". 
    As a decision scientist, reframe this into a crisp binary (Yes/No) question that addresses the core emotional or logical trade-off. 
    Avoid generic advice. Focus on the internal conflict.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reframedQuestion: { type: Type.STRING, description: "The crisp binary question." },
          reasoning: { type: Type.STRING, description: "Brief explanation of why this framing matters." }
        },
        required: ["reframedQuestion", "reasoning"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const getAnalysis = async (reframedQuestion: string): Promise<AnalysisResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Perform a lightweight decision analysis for: "${reframedQuestion}". 
    Provide:
    1. 3 concise bullets for 'If Yes' (long-term focus).
    2. 3 concise bullets for 'If No' (opportunity cost focus).
    3. The cost of delay (one sharp sentence).
    4. Reversibility (High/Medium/Low) and why.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          ifYes: { type: Type.ARRAY, items: { type: Type.STRING } },
          ifNo: { type: Type.ARRAY, items: { type: Type.STRING } },
          costOfDelay: { type: Type.STRING },
          reversibility: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
          reversibilityExplanation: { type: Type.STRING }
        },
        required: ["ifYes", "ifNo", "costOfDelay", "reversibility", "reversibilityExplanation"]
      }
    }
  });

  return JSON.parse(response.text);
};

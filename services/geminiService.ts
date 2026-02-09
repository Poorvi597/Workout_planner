
import { GoogleGenAI, Type } from "@google/genai";
import { WorkoutInput, WorkoutPlan } from "../types";

export const generateWorkoutPlan = async (input: WorkoutInput): Promise<WorkoutPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const prompt = `Create a detailed daily workout plan for a person with the following profile:
    - Goal: ${input.goal}
    - Time Available: ${input.timeAvailable} minutes
    - Fitness Level: ${input.level}

    The routine must include:
    1. Warm-up (prep the body)
    2. Main exercises (targeted to the goal)
    3. Proper rest periods (interspersed or explicit)
    4. Cool-down (recovery)

    Ensure the exercises are appropriate for a ${input.level} and fit within ${input.timeAvailable} minutes.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          workoutName: { type: Type.STRING },
          totalDuration: { type: Type.STRING },
          intensity: { type: Type.STRING },
          overview: { type: Type.STRING },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                duration: { type: Type.STRING },
                exercises: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      repsOrTime: { type: Type.STRING },
                      sets: { type: Type.STRING },
                      rest: { type: Type.STRING },
                      description: { type: Type.STRING }
                    },
                    required: ["name", "repsOrTime", "sets", "rest", "description"]
                  }
                }
              },
              required: ["title", "duration", "exercises"]
            }
          }
        },
        required: ["workoutName", "totalDuration", "intensity", "overview", "sections"]
      }
    },
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return data as WorkoutPlan;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Invalid response format from AI");
  }
};

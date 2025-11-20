import { GoogleGenAI, Modality, Type } from "@google/genai";

// Helper to get API client
const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key not found in environment");
  return new GoogleGenAI({ apiKey });
};

// Helper to get client with specific key (for Veo if needed, though we usually use env)
const getAiClientWithKey = (key: string) => {
  return new GoogleGenAI({ apiKey: key });
};

// --- Image Analysis (Gemini 3 Pro) ---
export const analyzeFaceImage = async (base64Image: string, mimeType: string) => {
  const ai = getAiClient();
  // Updated prompt to include recommendedRoutine
  const prompt = `Analyze this face for a facial fitness assessment. 
  Identify the face shape (Oval, Round, Square, etc.).
  Estimate the approximate face fat percentage (e.g., "15-20%") based on visual indicators like cheek fullness and jawline definition.
  Suggest 3 specific facial areas to target for "fat loss" or toning based on the image.
  Suggest 3 exercises for a recommended routine.
  Provide a brief motivational tip.
  Return response in JSON format with keys: faceShape, faceFatPercentage, areasToFocus (array of strings), recommendedRoutine (array of strings), tips.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: mimeType } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                faceShape: { type: Type.STRING },
                faceFatPercentage: { type: Type.STRING },
                areasToFocus: { type: Type.ARRAY, items: { type: Type.STRING } },
                // Added recommendedRoutine to schema
                recommendedRoutine: { type: Type.ARRAY, items: { type: Type.STRING } },
                tips: { type: Type.STRING }
            },
            required: ["faceShape", "faceFatPercentage", "areasToFocus", "recommendedRoutine", "tips"]
        }
      }
    });
    
    const parsed = JSON.parse(response.text || '{}');
    
    // Safety check to ensure arrays exist before returning
    return {
        faceShape: parsed.faceShape || "Unknown",
        faceFatPercentage: parsed.faceFatPercentage || "Unknown",
        areasToFocus: Array.isArray(parsed.areasToFocus) ? parsed.areasToFocus : [],
        // Added recommendedRoutine to return object
        recommendedRoutine: Array.isArray(parsed.recommendedRoutine) ? parsed.recommendedRoutine : [],
        tips: parsed.tips || "Stay consistent!"
    };
  } catch (error) {
    console.error("Analysis error", error);
    throw error;
  }
};

// --- Chatbot (Gemini 3 Pro) ---
export const sendChatMessage = async (history: any[], newMessage: string) => {
  const ai = getAiClient();
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    history: history,
    config: {
      systemInstruction: "You are a world-class Face Yoga and Gymnastics instructor. You provide expert advice on facial exercises, safety, and consistency. You are energetic and encouraging.",
    }
  });

  const response = await chat.sendMessage({ message: newMessage });
  return response.text;
};

// --- Fast Tips (Gemini 2.5 Flash) ---
export const getFastFitnessTip = async () => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: "Give me one short, punchy, scientifically-backed tip for reducing face puffiness or face fat. Max 20 words.",
  });
  return response.text;
};

// --- Progress Motivation (Gemini 2.5 Flash) ---
export const getProgressMotivation = async (workoutCount: number, mealCount: number) => {
  const ai = getAiClient();
  const prompt = `Write a short, high-energy motivational sentence (max 20 words) for a user who has completed ${workoutCount} workouts and logged ${mealCount} healthy meals. Focus on consistency and glow.`;
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });
  return response.text;
};

// --- Diet Search (Gemini 2.5 Flash + Google Search) ---
export const searchDietInfo = async (query: string) => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash', // Using Flash for search as per requirement
    contents: `User wants diet advice for face fat loss. Search query: ${query}. Summarize the findings with a focus on healthy, sustainable nutrition.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });
  
  // Extract text and grounding chunks
  const text = response.text;
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  
  const sources = chunks
    .map(c => c.web ? { title: c.web.title, uri: c.web.uri } : null)
    .filter(Boolean) as { title: string; uri: string }[];

  return { text, sources };
};

// --- Image Editing (Gemini 2.5 Flash Image) ---
export const editImageWithPrompt = async (base64Image: string, mimeType: string, prompt: string) => {
  const ai = getAiClient();
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType } },
        { text: prompt }
      ]
    },
    config: {
      responseModalities: [Modality.IMAGE]
    }
  });

  const parts = response.candidates?.[0]?.content?.parts;
  if (parts && parts[0].inlineData) {
    return `data:image/png;base64,${parts[0].inlineData.data}`;
  }
  throw new Error("No image generated");
};

// --- Veo Video Generation ---
export const generateVeoVideo = async (prompt: string, aspectRatio: '16:9' | '9:16', imageBase64?: string, apiKeyOverride?: string) => {
  // We prefer the override key because Veo often requires user-selected keys
  const key = apiKeyOverride || process.env.API_KEY;
  if (!key) throw new Error("No API Key for Veo");

  const ai = getAiClientWithKey(key);
  
  let operation;

  if (imageBase64) {
     // Image-to-Video
     operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || "Animate this naturally.",
        image: {
            imageBytes: imageBase64,
            mimeType: 'image/png' // Assuming PNG for simplicity in this demo
        },
        config: {
            numberOfVideos: 1,
            resolution: '720p', // Fast preview often defaults to 720p
            aspectRatio: aspectRatio
        }
     });
  } else {
      // Text-to-Video
      operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
            numberOfVideos: 1,
            resolution: '1080p',
            aspectRatio: aspectRatio
        }
      });
  }

  // Polling loop
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); // Check every 5s
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!videoUri) throw new Error("Video generation failed to return a URI");

  // Fetch the actual video bytes
  const videoRes = await fetch(`${videoUri}&key=${key}`);
  const videoBlob = await videoRes.blob();
  return URL.createObjectURL(videoBlob);
};
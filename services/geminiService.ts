import { GoogleGenAI, Type } from "@google/genai";
import { QuoteRequest, AIQuoteResponse } from '../types';

// Initialize Gemini
// NOTE: In a real production app, you should proxy these requests through your own backend
// to protect your API Key.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateSmartQuote = async (request: QuoteRequest): Promise<AIQuoteResponse> => {
  if (!apiKey) {
    // Fallback if no key is present for demo purposes
    console.warn("No API Key found, returning mock data");
    return {
      options: [
        {
          id: 'opt_1',
          provider: 'Swift Hauliers Ltd',
          vehicleType: 'Standard Flatbed',
          price: 85000,
          currency: 'KES',
          estimatedDays: 3,
          rating: 4.5
        },
        {
          id: 'opt_2',
          provider: 'East Africa Logistics',
          vehicleType: 'Heavy Duty Container Carrier',
          price: 92000,
          currency: 'KES',
          estimatedDays: 2,
          rating: 4.8
        },
        {
          id: 'opt_3',
          provider: 'Budget Transporters',
          vehicleType: 'Older Model Truck',
          price: 78000,
          currency: 'KES',
          estimatedDays: 4,
          rating: 4.0
        }
      ],
      distanceKm: 480,
      routeAdvice: "Standard route via Mombasa Road. Watch for construction near Mariakani.",
      riskFactors: ["Heavy traffic expected at Gilgil weighbridge."]
    };
  }

  const model = "gemini-2.5-flash";
  const prompt = `
    You are a logistics expert for East Africa.
    The user wants to move ${request.cargoType} (${request.weight} tonnes) from ${request.origin} to ${request.destination}.

    Generate 3 distinct quote options from different fictional but realistic transport companies in the region.
    1. A 'Saver' option (cheaper, maybe slower).
    2. A 'Standard' option (market rate).
    3. A 'Premium' or 'Express' option (faster, reliable, higher price).

    Consider current typical fuel prices in Kenya/East Africa, road conditions, and border delays.
    Return the result in strictly valid JSON format matching the schema provided.
    Currency should be KES if within Kenya, or USD for cross-border.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            options: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  provider: { type: Type.STRING },
                  vehicleType: { type: Type.STRING },
                  price: { type: Type.NUMBER },
                  currency: { type: Type.STRING },
                  estimatedDays: { type: Type.NUMBER },
                  rating: { type: Type.NUMBER }
                },
                required: ["id", "provider", "vehicleType", "price", "currency", "estimatedDays", "rating"]
              }
            },
            distanceKm: { type: Type.NUMBER },
            routeAdvice: { type: Type.STRING },
            riskFactors: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["options", "distanceKm", "routeAdvice", "riskFactors"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIQuoteResponse;
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Gemini Quote Error:", error);
    // Fallback
    return {
      options: [
        {
          id: 'err_1',
          provider: 'Standard Transport',
          vehicleType: 'General Truck',
          price: 90000,
          currency: 'KES',
          estimatedDays: 3,
          rating: 4.2
        }
      ],
      distanceKm: 500,
      routeAdvice: "AI service unavailable, using standard estimation.",
      riskFactors: []
    };
  }
};

export const chatWithAssistant = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  if (!apiKey) return "I'm sorry, I cannot connect to the AI service right now. Please check your API key.";

  try {
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: "You are 'DispatchBot', a helpful logistics assistant for Dispatch Kenya. You help drivers and cargo owners with questions about routes, customs documentation for East Africa (Kenya, Uganda, Rwanda, DRC), port procedures at Mombasa, and safety tips. Keep answers concise and professional."
      },
      history: history
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm having trouble connecting to the network. Please try again later.";
  }
};
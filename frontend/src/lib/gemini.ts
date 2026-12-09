import { GoogleGenAI } from '@google/genai';

/**
 * Server-side Gemini client for NetaLens Civic Intelligence.
 * Uses process.env.GEMINI_API_KEY exclusively on the server.
 */
export const NETALENS_GEMINI_MODEL = 'gemini-4-hydrogen';

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured on the server. Set GEMINI_API_KEY in the server environment to enable live AI analysis.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

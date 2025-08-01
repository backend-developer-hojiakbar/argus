
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiAnalysisResult, ThreatLevel } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY muhit o'zgaruvchisi o'rnatilmagan. Gemini API so'rovlari muvaffaqiyatsiz bo'ladi.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    threatCategory: {
        type: Type.STRING,
        description: 'Classify the content into one specific category: "Ekstremizm", "Terrorizm", "Dezinformatsiya", "Kiberbulling", "Nafrat Nutqi", "Ommaviy Tartibsizlikka Chaqiriq", "Shubhali Faoliyat", or "Yoʻq" (None).'
    },
    threatLevel: {
        type: Type.STRING,
        enum: [ThreatLevel.CRITICAL, ThreatLevel.HIGH, ThreatLevel.MEDIUM, ThreatLevel.LOW, ThreatLevel.NONE],
        description: 'Assign a threat level. "Jiddiy" for immediate, credible threats. "Yuqori" for serious calls to action. "Oʻrtacha" for significant disinformation or hate speech. "Past" for minor violations. "Yoʻq" for safe content.'
    },
    summary: {
        type: Type.STRING,
        description: 'A brief, neutral, one-sentence summary of the content.'
    },
    keywords: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'A list of 3-5 keywords or named entities from the text that are most relevant to the classification.'
    },
    confidenceScore: {
        type: Type.NUMBER,
        description: 'Your confidence in this analysis, from 0.0 to 1.0. Example: 0.95.'
    },
    reasoning: {
        type: Type.STRING,
        description: 'Briefly explain why this classification and threat level were chosen, citing specific parts of the content. Example: "Classified as High threat due to the direct call to \'take up arms\'."'
    }
  },
  required: ['threatCategory', 'threatLevel', 'summary', 'keywords', 'confidenceScore', 'reasoning'],
};


export const analyzeContentWithGeminiStream = async function* (content: string): AsyncGenerator<string, void, unknown> {
    try {
        const result = await ai.models.generateContentStream({
            model: "gemini-2.5-flash",
            contents: `Analyze the following social media content. Strictly adhere to the provided JSON schema for classification. Content: "${content}"`,
            config: {
                systemInstruction: "You are a top-tier security analyst for the ARGUS platform, specializing in identifying and classifying digital threats from social media. Your analysis must be precise, objective, and strictly adhere to the provided JSON schema. Your mission is critical for national security.",
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
                temperature: 0.1,
            },
        });

        for await (const chunk of result) {
            yield chunk.text;
        }

    } catch (error) {
        console.error("Gemini bilan kontentni tahlil qilishda xatolik:", error);
        let errorMessage = "Tahlil paytida noma'lum xatolik yuz berdi.";
        if (error instanceof Error) {
            if (error.message.includes("API_KEY")) {
                errorMessage = "API kaliti yaroqsiz yoki mavjud emas. Iltimos, konfiguratsiyani tekshiring.";
            } else if (error.message.includes("429")) {
                errorMessage = "API so'rovlari chegarasi oshib ketdi. Iltimos, keyinroq qayta urinib ko'ring.";
            } else {
                 errorMessage = error.toString();
            }
        }
        // Yield a structured error object as a string
        const errorResult: GeminiAnalysisResult = {
            threatCategory: 'Tahlil Xatosi',
            threatLevel: ThreatLevel.LOW,
            summary: `Kontentni tahlil qilib bo'lmadi.`,
            reasoning: errorMessage,
            keywords: ['xato', 'tahlil muvaffaqiyatsiz'],
            confidenceScore: 0.0,
        };
        yield JSON.stringify(errorResult, null, 2);
    }
};

export const parseGeminiJson = (jsonText: string): GeminiAnalysisResult | null => {
    try {
        const parsedResult = JSON.parse(jsonText);
        
        // Ensure the threat level is a valid enum value, default to NONE if not
        const validThreatLevels = Object.values(ThreatLevel);
        if (!validThreatLevels.includes(parsedResult.threatLevel)) {
            console.warn(`API dan yaroqsiz "${parsedResult.threatLevel}" tahdid darajasi olindi. Standart "Yo'q" ga o'zgartirildi.`);
            parsedResult.threatLevel = ThreatLevel.NONE;
        }

        return parsedResult as GeminiAnalysisResult;

    } catch(e) {
        console.error("Gemini JSON javobini tahlil qilib bo‘lmadi:", e);
        console.error("Muammoli JSON matni:", jsonText);
        return {
             threatCategory: 'Tahlil qilishda xatolik',
             threatLevel: ThreatLevel.LOW,
             summary: 'AI dan kelgan tahlil javobini o\'qib bo\'lmadi.',
             reasoning: 'Javob yaroqli JSON formatida emas edi. Bu API dan noto\'g\'ri javob yoki kontent xavfsizligi blokirovkasi tufayli bo\'lishi mumkin.',
             keywords: ['xato', 'json', 'tahlil'],
             confidenceScore: 0.0
        }
    }
};

export const translateTextWithGemini = async (text: string, targetLang: string = "English"): Promise<string> => {
    try {
        if (!process.env.API_KEY) {
            return "Tarjima muvaffaqiyatsiz: API Kaliti sozlanmagan.";
        }
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Translate the following text to ${targetLang}. IMPORTANT: Return ONLY the translated text, without any introductory phrases, explanations, or quotation marks. Text: "${text}"`,
            config: {
                temperature: 0,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Gemini bilan matnni tarjima qilishda xatolik:", error);
        if (error instanceof Error && error.message.includes("429")) {
            return "Tarjima muvaffaqiyatsiz: So'rovlar chegarasi oshib ketdi.";
        }
        return "API xatosi tufayli tarjima muvaffaqiyatsiz tugadi.";
    }
};

// NOTE: This client-side approach can be blocked by CORS policies.
// A robust solution would involve a backend proxy to fetch the image.
const imageUrlToBase64 = async (url: string): Promise<{mimeType: string, data: string}> => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP xatosi! status: ${response.status}`);
    }
    const blob = await response.blob();
    const mimeType = blob.type;
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64Data = (reader.result as string).split(',')[1];
            resolve({ mimeType, data: base64Data });
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

export const analyzeImageWithGemini = async (imageUrl: string): Promise<string> => {
     try {
        if (!process.env.API_KEY) {
            return "Tasvir tahlili muvaffaqiyatsiz: API Kaliti sozlanmagan.";
        }
        const { mimeType, data } = await imageUrlToBase64(imageUrl);

        const imagePart = {
            inlineData: {
                mimeType: mimeType,
                data: data,
            },
        };

        const textPart = {
            text: "Perform a security analysis of this image. Provide a factual, neutral description. Specifically report on the following points in a numbered list: 1. Weapons or military equipment. 2. Extremist symbols, hate speech, or flags of unrecognized groups. 3. Crowds, protests, or riots. 4. Transcription of all visible text (signs, banners, etc.). 5. Overall assessment of the scene and activity. If no threats are found, start the response with \"No immediate threats detected.\""
        };
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
        });

        return response.text;

    } catch (error) {
        console.error("Gemini bilan rasmni tahlil qilishda xatolik:", error);
        if (error instanceof Error) {
             if (error.message.includes("429")) {
                return "Tasvir tahlili muvaffaqiyatsiz: So'rovlar chegarasi oshib ketdi.";
             }
             if (error.message.includes("CORS")) {
                 return "Tasvir tahlili muvaffaqiyatsiz: Xavfsizlik (CORS) cheklovlari tufayli tasvirni yuklab bo'lmadi. Tashqi tasvirlar uchun backend proksi kerak.";
             }
        }
        return "API yoki tarmoq xatosi tufayli tasvir tahlili amalga oshmadi.";
    }
};

export const generateDashboardSummary = async (contentItems: string): Promise<string> => {
    try {
        if (!process.env.API_KEY) {
            return "Xulosa yaratib bo'lmadi: API Kaliti sozlanmagan.";
        }
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are the ARGUS platform's lead intelligence briefer. Based on the following high-priority alerts from the last 24 hours, provide a concise, 2-3 sentence executive summary of the current threat landscape in Uzbek. Highlight any emerging trends or coordinated activity. Alerts: ${contentItems}`,
            config: {
                temperature: 0.3,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Gemini bilan xulosa yaratishda xatolik:", error);
        return "Sun'iy intellekt tahlilchisi hozirda mavjud emas. Xulosa yaratib bo'lmadi.";
    }
};

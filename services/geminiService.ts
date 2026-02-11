import { GoogleGenAI, Type, Chat } from "@google/genai";
import { ConversationTurn, Personality } from "../types";
import { decodeAudioData, createWavBlob } from "../utils/audio";

const API_KEY = process.env.API_KEY || '';

export const generateBoneAppleTea = async (
  text: string,
  inputLang: string,
  outputLang: string,
  conversationLang: string,
  personality: Personality
): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const systemInstruction = `
    You are a "Bone Apple Tea" (Malapropism) generator. 
    Your task is to take an input text and rewrite it using completely different real words from the output language.
    The new phrase MUST sound phonetically identical (or extremely close) to the original text when read aloud.
    
    Rules:
    1. The meaning of the new phrase should be unrelated to the original.
    2. Use valid, correctly spelled words from the target language.
    3. Do NOT translate the meaning. Translate the SOUND.
    4. If Input Language is different from Output Language, capture the sound of the Input Language and write it using words from the Output Language.
    5. Always provide a Romanized transliteration (pronunciation guide) if the Output Language uses a non-Latin script (e.g. Chinese, Japanese, Korean, Russian, etc.).
    
    Personality Modifier: ${personality.promptModifier}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Input Language: ${inputLang}
        Output Language: ${outputLang}
        Conversation Language: ${conversationLang}
        Input Text: "${text}"
        
        Generate the Bone Apple Tea version now.
      `,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.95,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            malapropism: {
              type: Type.STRING,
              description: "The generated phonetic phrase",
            },
            transliteration: {
              type: Type.STRING,
              description: "Romanized pronunciation/transliteration of the malapropism (e.g. Pinyin, Romaji). Required if output is not Latin script, otherwise optional.",
            },
            explanation: {
              type: Type.STRING,
              description: "A very brief, humorous gloss of what the new phrase literally means."
            },
            validScenario: {
              type: Type.STRING,
              description: "A humorous, specific description of a real-world situation where using this nonsense malapropism would actually make logical sense. Example: For 'Bone Apple Tea', scenario is 'Serving a hot beverage made from skeletal remains and fruit'."
            },
            confusionScore: {
              type: Type.NUMBER,
              description: "A integer score from 1 to 10 indicating how mentally confusing or chaotic the malapropism is.",
            },
            monologue: {
              type: Type.STRING,
              description: "A short (1-2 sentences) first-person monologue from the selected personality explaining how they misheard the original text."
            },
            conversation: {
              type: Type.ARRAY,
              description: `A longer, humorous conversation (6-10 turns) between a Stranger and the Personality. The conversation MUST be in ${conversationLang}. The Stranger tries to communicate the original meaning, while the Personality consistently mishears it using the malapropism logic.`,
              items: {
                type: Type.OBJECT,
                properties: {
                  speaker: { type: Type.STRING, enum: ['Stranger', 'Personality'] },
                  text: { type: Type.STRING, description: `The dialogue line in ${conversationLang}.` },
                  translation: { type: Type.STRING, description: "English translation of the dialogue line, if the text is not in English." }
                }
              }
            }
          }
        }
      }
    });

    const jsonResponse = JSON.parse(response.text || '{}');
    return JSON.stringify(jsonResponse); 
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate the magic. The spirits are confused.");
  }
};

// Create a Chat Session for the Interactive Tab
export const createChatSession = (personality: Personality): Chat => {
  if (!API_KEY) throw new Error("API Key Missing");
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `
        You are acting as the character: ${personality.name}.
        Description: ${personality.description}
        
        Your Goal: Chat with the user. You are obsessed with malapropisms (mistaking words for similar sounding words).
        Always interpret what the user says incorrectly if possible, or use malapropisms in your own speech.
        
        Personality specific instructions: ${personality.promptModifier}
        
        Keep your responses relatively short (1-3 sentences) and conversational.
      `,
      thinkingConfig: {
        thinkingBudget: 1024, // Enable thinking for deeper character immersion
      },
    },
  });
};

// Generate Single Speaker Audio for the Malapropism
export const generateSingleSpeakerAudio = async (text: string, voiceName: string): Promise<{ buffer: AudioBuffer, blob: Blob }> => {
  if (!API_KEY) throw new Error("API Key Missing");
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  // Use simple string content to ensure role is handled correctly by SDK
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: text,
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voiceName },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    console.error("Full Response on Error:", JSON.stringify(response, null, 2));
    throw new Error("No audio generated. The model might have been blocked or failed to produce audio.");
  }

  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  const buffer = await decodeAudioData(base64Audio, ctx, 24000);
  const blob = createWavBlob(buffer.getChannelData(0));
  
  return { buffer, blob };
};

// Generate Multi-Speaker Audio for the Conversation
export const generateConversationAudio = async (
  turns: ConversationTurn[], 
  personalityVoice: string
): Promise<{ buffer: AudioBuffer, blob: Blob }> => {
  if (!API_KEY) throw new Error("API Key Missing");
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Construct the prompt for TTS
  let prompt = "Read the following conversation naturally:\n\n";
  turns.forEach(turn => {
    prompt += `${turn.speaker}: ${turn.text}\n`;
  });

  // Determine Stranger voice (use a neutral one different from personality if possible)
  const strangerVoice = personalityVoice === 'Puck' ? 'Kore' : 'Puck';

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: prompt,
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        multiSpeakerVoiceConfig: {
          speakerVoiceConfigs: [
            {
              speaker: 'Stranger',
              voiceConfig: { prebuiltVoiceConfig: { voiceName: strangerVoice } }
            },
            {
              speaker: 'Personality',
              voiceConfig: { prebuiltVoiceConfig: { voiceName: personalityVoice } }
            }
          ]
        }
      }
    }
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    console.error("Full Response on Error:", JSON.stringify(response, null, 2));
    throw new Error("No audio generated. The model might have been blocked or failed to produce audio.");
  }

  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  const buffer = await decodeAudioData(base64Audio, ctx, 24000);
  const blob = createWavBlob(buffer.getChannelData(0));

  return { buffer, blob };
};
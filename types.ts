export enum PersonalityId {
  CLASSIC = 'classic',
  POET = 'poet',
  CHEF = 'chef',
  CORPORATE = 'corporate',
  CHAOTIC = 'chaotic',
  MEME = 'meme',
  GRANDPARENT = 'grandparent',
  FORMAL = 'formal'
}

export interface Personality {
  id: PersonalityId;
  name: string;
  description: string;
  icon: string;
  promptModifier: string;
  voiceName: string; // Gemini TTS Voice Name
}

export interface Language {
  code: string;
  name: string;
}

export interface ConversationTurn {
  speaker: 'Stranger' | 'Personality';
  text: string;
  translation?: string;
}

export interface GenerationResult {
  original: string;
  result: string;
  personality: PersonalityId;
  transliteration?: string;
  explanation?: string;
  monologue?: string;
  conversation?: ConversationTurn[];
  confusionScore?: number;
  validScenario?: string;
}
import { Language, Personality, PersonalityId } from './types';

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
];

export const PERSONALITIES: Personality[] = [
  {
    id: PersonalityId.CLASSIC,
    name: 'The Classic',
    description: 'Standard Bone Apple Tea. Misheard words that sound just right.',
    icon: '🍖',
    promptModifier: 'Your goal is the quintessential "Bone Apple Tea". Use standard, common dictionary words to construct the phonetic equivalent. Do not stick to a theme. The result should look like a genuine mistake made by someone who has heard the phrase but has absolutely no idea how to spell it. It must sound IDENTICAL to the input when read aloud.',
    voiceName: 'Puck'
  },
  {
    id: PersonalityId.CHEF,
    name: 'The Chef',
    description: 'Tries to make everything sound like a grocery list or menu item.',
    icon: '👨‍🍳',
    promptModifier: 'You are a culinary genius obsessed with food. Reconstruct the input text phonetically using ONLY words related to cooking, ingredients, dining, grocery items, or kitchenware. The result should sound like the original text but read like a shopping list or a restaurant menu description.',
    voiceName: 'Fenrir'
  },
  {
    id: PersonalityId.POET,
    name: 'The Poet',
    description: 'Uses flowery, archaic, or sophisticated vocabulary.',
    icon: '📜',
    promptModifier: 'You are a dramatic poet. Reconstruct the input text phonetically using flowery, archaic, overly sophisticated, or romantic vocabulary. The result should look like a line from a complex, pretentious poem that accidentally sounds exactly like the input text.',
    voiceName: 'Zephyr'
  },
  {
    id: PersonalityId.CORPORATE,
    name: 'The Executive',
    description: 'Uses business jargon and corporate speak.',
    icon: '💼',
    promptModifier: 'You are a corporate executive in a board meeting. Reconstruct the input text phonetically using business jargon, office terminology, and corporate buzzwords (e.g., synergy, leverage, deep dive, circle back). The result should look like a nonsensical business strategy memo.',
    voiceName: 'Charon'
  },
  {
    id: PersonalityId.CHAOTIC,
    name: 'Chaotic Evil',
    description: 'Completely nonsensical sentence structures.',
    icon: '🤪',
    promptModifier: 'You are an agent of pure chaos. Reconstruct the input text phonetically using the most random, disjointed, and grammatically incorrect sequence of words possible. Break syntax. Use verbs as nouns. The sentence structure should be broken and weird, yet the sound must remain perfect.',
    voiceName: 'Kore'
  },
  {
    id: PersonalityId.MEME,
    name: 'Meme Lord',
    description: 'Brainrot, internet slang, and viral culture.',
    icon: '🐸',
    promptModifier: 'You are terminally online. Reconstruct the input text phonetically using modern internet slang, gamer terms, Gen Z vocabulary (e.g., rizz, no cap, skibidi, fanum tax, yeet), and meme references. The result should look like a "brainrot" shitpost but sound like the original text.',
    voiceName: 'Puck'
  },
  {
    id: PersonalityId.GRANDPARENT,
    name: 'Grandparent',
    description: 'Sweet, cozy, and slightly confused by modern times.',
    icon: '🧶',
    promptModifier: 'You are a sweet, slightly confused elderly person. Reconstruct the input text phonetically using cozy, old-fashioned vocabulary (gardening, knitting, baking, hard candies, grandkinds). It should look like a sweet misunderstanding in a handwritten letter.',
    voiceName: 'Fenrir'
  },
  {
    id: PersonalityId.FORMAL,
    name: 'The Aristocrat',
    description: 'Overly polite, archaic, and faux-sophisticated.',
    icon: '🧐',
    promptModifier: 'You are a Victorian aristocrat or a Duke. Reconstruct the input text phonetically using extremely formal, high-society, and archaic English. The result should look like a polite inquiry or a declaration from the upper crust, even if the meaning is nonsense.',
    voiceName: 'Charon'
  },
];

export const IDIOMS = [
  "A blessing in disguise",
  "A dime a dozen",
  "Beat around the bush",
  "Better late than never",
  "Bite the bullet",
  "Break a leg",
  "Call it a day",
  "Cut corners",
  "Get out of hand",
  "Hit the sack",
  "It's not rocket science",
  "Let the cat out of the bag",
  "Make a long story short",
  "Miss the boat",
  "No pain, no gain",
  "On the ball",
  "Pull someone's leg",
  "Speak of the devil",
  "The best of both worlds",
  "Time flies when you're having fun",
  "Under the weather",
  "We'll cross that bridge when we come to it",
  "Wrap your head around something",
  "You can say that again"
];
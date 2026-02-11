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
    promptModifier: 'Focus on common dictionary words that phonetically mimic the input. The result should be a classic "malapropism" that looks like a mistake but sounds identical when read aloud.',
    voiceName: 'Puck'
  },
  {
    id: PersonalityId.CHEF,
    name: 'The Chef',
    description: 'Tries to make everything sound like a grocery list or menu item.',
    icon: '👨‍🍳',
    promptModifier: 'Prioritize using food, cooking, dining, or grocery-related words in the output if possible, while maintaining strict phonetic accuracy.',
    voiceName: 'Fenrir'
  },
  {
    id: PersonalityId.POET,
    name: 'The Poet',
    description: 'Uses flowery, archaic, or sophisticated vocabulary.',
    icon: '📜',
    promptModifier: 'Use sophisticated, archaic, flowery, or complex vocabulary to construct the phonetic equivalent. The result should look like bad poetry.',
    voiceName: 'Zephyr'
  },
  {
    id: PersonalityId.CORPORATE,
    name: 'The Executive',
    description: 'Uses business jargon and corporate speak.',
    icon: '💼',
    promptModifier: 'Try to incorporate business jargon, corporate buzzwords, or office terminology into the phonetic reconstruction.',
    voiceName: 'Charon'
  },
  {
    id: PersonalityId.CHAOTIC,
    name: 'Chaotic Evil',
    description: 'Completely nonsensical sentence structures.',
    icon: '🤪',
    promptModifier: 'Make the resulting sentence structure as grammatically disjointed and nonsensical as possible, while keeping the sound perfect.',
    voiceName: 'Kore'
  },
  {
    id: PersonalityId.MEME,
    name: 'Meme Lord',
    description: 'Brainrot, internet slang, and viral culture.',
    icon: '🐸',
    promptModifier: 'Heavily incorporate internet slang, leetspeak, brainrot terms (like "skibidi", "fanum tax", "rizz", "no cap"), and meme references into the phonetic reconstruction. The result should look like a shitpost but sound like the original text.',
    voiceName: 'Puck'
  },
  {
    id: PersonalityId.GRANDPARENT,
    name: 'Grandparent',
    description: 'Sweet, cozy, and slightly confused by modern times.',
    icon: '🧶',
    promptModifier: 'Rephrase the text as if misheard by a well-meaning elderly person. Use old-fashioned, cozy, or slightly out-of-touch vocabulary. It should sound like a sweet misunderstanding using knitting, gardening, or hard candy metaphors where possible.',
    voiceName: 'Fenrir'
  },
  {
    id: PersonalityId.FORMAL,
    name: 'The Aristocrat',
    description: 'Overly polite, archaic, and faux-sophisticated.',
    icon: '🧐',
    promptModifier: 'Use extremely formal, archaic, Victorian, or overly polite vocabulary to construct the phonetic equivalent. The result should look like a distinguished gentleman trying to say the phrase but getting it hilariously wrong with high-society words.',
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
import type { AudioKey } from '../audio/audioManifest';

export interface LessonCard {
  id: string;
  prompt: string;
  coptic: string;
  transliteration: string;
  audioKey: AudioKey;
  options: string[];
  correctIndex: number;
  tip: string;
}

export const lesson1 = {
  id: 's1-vowels-intro',
  title: 'Script Lab S.1 — Bohairic Vowels & Greeting',
  xpReward: 25,
  cards: [
    {
      id: 'c1',
      prompt: 'Tap play, then pick the sound of this Bohairic letter:',
      coptic: 'ⲏ',
      transliteration: 'Ēta',
      audioKey: 'sl_s1_eeta',
      options: ['ee (long e)', 'sh', 'kh'],
      correctIndex: 0,
      tip: 'Ēta (ⲏ) is a long vowel sound—great to pair with your deacon reference clip.',
    },
    {
      id: 'c2',
      prompt: 'Which greeting matches this Coptic phrase?',
      coptic: 'Ⲭⲉⲣⲉ Ⲙⲁⲣⲓⲁ',
      transliteration: 'Chere Maria',
      audioKey: 'u1_shere_maria',
      options: ['Hail Mary', 'Amen', 'Glory to God'],
      correctIndex: 0,
      tip: 'In Bohairic greeting drills, context and audio phrasing matter as much as single letters.',
    },
    {
      id: 'c3',
      prompt: 'Listen to the spoken prayer cue and choose its type:',
      coptic: 'Ⲁⲅⲓⲟⲥ',
      transliteration: 'Agios',
      audioKey: 'h01_agios_spoken',
      options: ['Spoken reference', 'Chanted melody', 'Number'],
      correctIndex: 0,
      tip: 'Keeping spoken and chanted clips separate makes early pronunciation practice much clearer.',
    },
  ] satisfies LessonCard[],
};
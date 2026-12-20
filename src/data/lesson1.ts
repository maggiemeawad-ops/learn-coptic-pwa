import type { AudioKey } from '../audio/audioManifest';
import { assertCleanCopticRows } from '../lib/curriculumGuard';

export interface ScriptLabRow {
  id: string;
  coptic: string;
  label: string;
  audioKey?: AudioKey;
}

export const scriptLabS1Rows: ScriptLabRow[] = assertCleanCopticRows([
  { id: 'vowels-1', coptic: 'Ⲁ ⲁ / Ⲉ ⲉ', label: 'Alpha & Ei', audioKey: 'sl_s1_eeta' },
  { id: 'vowels-2', coptic: 'Ⲏ ⲏ', label: 'Ēta', audioKey: 'sl_s1_eeta' },
  { id: 'vowels-3', coptic: 'Ⲓ ⲓ / Ⲟ ⲟ / Ⲩ ⲩ / Ⲱ ⲱ', label: 'Yota, O, Epsilon, Omega' },
  { id: 'cons-1', coptic: 'Ⲙ ⲙ / Ⲛ ⲛ / Ⲕ ⲕ / Ⲧ ⲧ', label: 'Mey, Ney, Kappa, Tav' },
  { id: 'word-1', coptic: 'ⲕⲁⲧⲁ', label: 'kata' },
  { id: 'cons-2', coptic: 'Ⲣ ⲣ / Ⲥ ⲥ', label: 'Ro & Seema' },
  { id: 'cons-3', coptic: 'Ⲡ ⲡ / Ⲗ ⲗ / Ⲫ ⲫ / Ⲍ ⲍ', label: 'Pe, Lola, Phi, Zeeta' },
  { id: 'word-2', coptic: 'ⲡⲁⲗⲓⲛ', label: 'palin' },
  { id: 'cons-4', coptic: 'Ⲝ ⲝ / Ⲯ ⲯ / Ⲋ ⲋ', label: 'Exi, Epsi, Sou' },
  { id: 'review-1', coptic: 'Ⲏ ⲏ, Ⲣ ⲣ, Ⲥ ⲥ, Ⲫ ⲫ', label: 'Review set' },
]);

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
  id: 's1-script-lab',
  title: 'Script Lab S.1 — Bohairic Alphabet & Words',
  xpReward: 25,
  cards: [
    {
      id: 'c1',
      prompt: 'Tap play, then pick the vowel pair shown:',
      coptic: scriptLabS1Rows[1].coptic,
      transliteration: scriptLabS1Rows[1].label,
      audioKey: 'sl_s1_eeta',
      options: ['Ēta (long e)', 'Alpha & Ei', 'Ro & Seema'],
      correctIndex: 0,
      tip: 'Confirmed Unicode Coptic from your sheet—no CSS casing transforms used.',
    },
    {
      id: 'c2',
      prompt: 'Which word matches this Coptic string?',
      coptic: scriptLabS1Rows[4].coptic,
      transliteration: scriptLabS1Rows[4].label,
      audioKey: 'u1_shere_maria',
      options: ['kata', 'palin', 'agios'],
      correctIndex: 0,
      tip: 'Keep lesson text stored in UTF-8 Unicode so sheet edits stay faithful.',
    },
    {
      id: 'c3',
      prompt: 'Identify this second practice word from S.1:',
      coptic: scriptLabS1Rows[7].coptic,
      transliteration: scriptLabS1Rows[7].label,
      audioKey: 'h01_agios_spoken',
      options: ['palin', 'kata', 'shere'],
      correctIndex: 0,
      tip: 'Ready for a dedicated deacon audio key once your recording clips are mapped.',
    },
  ] satisfies LessonCard[],
};
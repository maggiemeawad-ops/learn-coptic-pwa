export type AudioKey =
  | 'ui_tap_correct'
  | 'ui_tap_incorrect'
  | 'ui_tap_tip'
  | 'ui_lesson_complete_short'
  | 'ui_lesson_complete_boss'
  | 'sl_s1_eeta'
  | 'u1_shere_maria'
  | 'h01_agios_spoken'
  | 'h01_agios_chanted'
  | 'h05_tai_shori';

export type AudioStatus = 'ui' | 'placeholder' | 'pilot' | 'approved';

export interface AudioEntry {
  url: string;
  status: AudioStatus;
  channel: 'ui' | 'voice';
}

export const audioManifest: Record<AudioKey, AudioEntry> = {
  // UI Feedback Cues
  ui_tap_correct: { url: '/audio/ui/ui_tap_correct.wav', status: 'ui', channel: 'ui' },
  ui_tap_incorrect: { url: '/audio/ui/ui_tap_incorrect.wav', status: 'ui', channel: 'ui' },
  ui_tap_tip: { url: '/audio/ui/ui_tap_tip.wav', status: 'ui', channel: 'ui' },
  ui_lesson_complete_short: { url: '/audio/ui/ui_lesson_complete_short.wav', status: 'ui', channel: 'ui' },
  ui_lesson_complete_boss: { url: '/audio/ui/ui_lesson_complete_boss.wav', status: 'ui', channel: 'ui' },

  // Content Placeholders (swap URLs & status when deacon recordings arrive)
  sl_s1_eeta: { url: '/audio/content/demo_sl_s1_eeta.wav', status: 'placeholder', channel: 'voice' },
  u1_shere_maria: { url: '/audio/content/demo_u1_shere_maria.wav', status: 'placeholder', channel: 'voice' },
  h01_agios_spoken: { url: '/audio/content/demo_h01_agios_spoken.wav', status: 'placeholder', channel: 'voice' },
  h01_agios_chanted: { url: '/audio/content/demo_h01_agios_chanted.wav', status: 'placeholder', channel: 'voice' },
  h05_tai_shori: { url: '/audio/content/demo_h05_tai_shori_demo.wav', status: 'placeholder', channel: 'voice' },
};
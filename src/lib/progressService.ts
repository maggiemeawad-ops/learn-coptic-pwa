import { supabase } from './supabase';

export interface ProgressState {
  xp: number;
  completedLessons: string[];
}

const LOCAL_KEY = 'learn_coptic_progress_v1';

export function loadLocalProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return { xp: 0, completedLessons: [] };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
    };
  } catch {
    return { xp: 0, completedLessons: [] };
  }
}

export function saveLocalProgress(state: ProgressState): void {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted modes
  }
}

export async function syncProgressToSupabase(state: ProgressState): Promise<void> {
  if (!supabase) return;

  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) return;

  const { error } = await supabase.from('user_progress').upsert({
    user_id: user.id,
    xp: state.xp,
    completed_lessons: state.completedLessons,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    console.warn('[progressService] Supabase sync failed:', error.message);
  }
}
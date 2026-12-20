import { useEffect, useState } from 'react';
import { CopticText } from './components/CopticText';
import { lesson1 } from './data/lesson1';
import { audioService } from './audio/AudioService';
import {
  loadLocalProgress,
  saveLocalProgress,
  syncProgressToSupabase,
  type ProgressState,
} from './lib/progressService';

type Screen = 'home' | 'lesson' | 'complete';

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [progress, setProgress] = useState<ProgressState>(() => loadLocalProgress());
  const [cardIndex, setCardIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    saveLocalProgress(progress);
    void syncProgressToSupabase(progress);
  }, [progress]);

  const currentCard = lesson1.cards[cardIndex];
  const isCorrect = selectedOption === currentCard?.correctIndex;
  const lessonCompleted = progress.completedLessons.includes(lesson1.id);
  const progressPct = ((cardIndex + (isAnswered ? 1 : 0)) / lesson1.cards.length) * 100;

  function startLesson() {
    setCardIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScreen('lesson');
  }

  function handlePlayAudio() {
    void audioService.play(currentCard.audioKey);
  }

  function handleSelectOption(index: number) {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentCard.correctIndex) {
      void audioService.play('ui_tap_correct');
    } else {
      void audioService.play('ui_tap_incorrect');
    }
  }

  function handleNext() {
    if (cardIndex < lesson1.cards.length - 1) {
      setCardIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      void audioService.play('ui_lesson_complete_short');
      setProgress((prev: ProgressState) => {
        const alreadyDone = prev.completedLessons.includes(lesson1.id);
        return {
          xp: prev.xp + lesson1.xpReward,
          completedLessons: alreadyDone
            ? prev.completedLessons
            : [...prev.completedLessons, lesson1.id],
        };
      });
      setScreen('complete');
    }
  }

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand-group">
          <div className="brand-badge" aria-hidden="true">
            <CopticText text="Ϫ" />
          </div>
          <span className="brand-title">Learn Coptic</span>
        </div>
        <div className="xp-pill" aria-label={`${progress.xp} experience points`}>
          <span>✦</span>
          <span>{progress.xp} XP</span>
        </div>
      </header>

      {screen === 'home' && (
        <>
          <section className="card hero-card">
            <div className="jomi-chip">
              <span>Guided by Jōmi</span>
              <CopticText text="(Ϫⲱⲙⲓ)" />
            </div>
            <h1 className="hero-title">Bohairic Coptic &amp; Liturgy</h1>
            <p className="hero-subtitle">
              Short, focused practice in verified Unicode Coptic—built to work smoothly offline on your phone.
            </p>
            <button type="button" className="btn btn-primary" onClick={startLesson}>
              {lessonCompleted ? 'Practice Script Lab S.1 Again' : 'Start Script Lab S.1'}
            </button>
          </section>

          <section className="card">
            <div className="path-title">Your Learning Path</div>
            <div className="path-list">
              <div className={`path-item ${lessonCompleted ? 'completed' : ''}`}>
                <div className="path-meta">
                  <span className="path-title">S.1 — Bohairic Alphabet &amp; Words</span>
                  <span className="path-desc">
                    {lesson1.cards.length} quick cards · +{lesson1.xpReward} XP
                  </span>
                </div>
                <span className={`status-tag ${lessonCompleted ? 'status-done' : 'status-open'}`}>
                  {lessonCompleted ? 'Completed' : 'Ready'}
                </span>
              </div>

              <div className="path-item" aria-disabled="true">
                <div className="path-meta">
                  <span className="path-title">S.2 — Demotic Letters &amp; Jenkem</span>
                  <span className="path-desc">Coming next from your curriculum</span>
                </div>
                <span className="status-tag status-locked">Soon</span>
              </div>

              <div className="path-item" aria-disabled="true">
                <div className="path-meta">
                  <span className="path-title">Hymns Library — Spoken &amp; Chanted</span>
                  <span className="path-desc">Ready for pilot deacon recordings</span>
                </div>
                <span className="status-tag status-locked">Soon</span>
              </div>
            </div>
          </section>
        </>
      )}

      {screen === 'lesson' && currentCard && (
        <section className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <button type="button" className="btn btn-ghost" onClick={() => setScreen('home')}>
              ← Back
            </button>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
              Card {cardIndex + 1} of {lesson1.cards.length}
            </span>
          </div>

          <div className="progress-track" aria-label="Lesson progress">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <p style={{ margin: '18px 0 0', fontWeight: 600, color: 'var(--ink)' }}>
            {currentCard.prompt}
          </p>

          <div className="coptic-stage">
            <p className="coptic-display">
              <CopticText text={currentCard.coptic} />
            </p>
            <p className="coptic-hint">Placeholder audio active until deacon clips arrive</p>
            <div style={{ marginTop: 14 }}>
              <button type="button" className="btn btn-secondary" onClick={handlePlayAudio}>
                ▶ Play Audio
              </button>
            </div>
          </div>

          <div className="options-grid">
            {currentCard.options.map((option, idx) => {
              let stateClass = '';
              if (isAnswered) {
                if (idx === currentCard.correctIndex) stateClass = 'correct';
                else if (idx === selectedOption) stateClass = 'incorrect';
              }
              return (
                <button
                  key={option}
                  type="button"
                  className={`option-btn ${stateClass}`}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className={`tip-box ${isCorrect ? 'correct' : 'incorrect'}`}>
              <strong>{isCorrect ? 'Well done!' : 'Good try.'}</strong> {currentCard.tip}
            </div>
          )}

          {isAnswered && (
            <div className="lesson-footer">
              <span style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                {cardIndex < lesson1.cards.length - 1 ? 'Next card ready' : 'Finish to claim XP'}
              </span>
              <button type="button" className="btn btn-primary" style={{ width: 'auto' }} onClick={handleNext}>
                {cardIndex < lesson1.cards.length - 1 ? 'Continue →' : 'Finish Lesson'}
              </button>
            </div>
          )}
        </section>
      )}

      {screen === 'complete' && (
        <section className="card complete-card">
          <div className="jomi-chip">
            <span>Script Lab S.1 Complete</span>
          </div>
          <h2 className="hero-title">Wonderful work!</h2>
          <p className="hero-subtitle">
            Your progress is saved locally and ready to sync to Supabase whenever you sign in.
          </p>
          <div className="complete-xp">+{lesson1.xpReward} XP</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button type="button" className="btn btn-primary" onClick={() => setScreen('home')}>
              Back to Home
            </button>
            <button type="button" className="btn btn-secondary" onClick={startLesson}>
              Review Again
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

export default App;
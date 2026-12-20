import { useState } from 'react';
import { audioService } from './audio/AudioService';
import { CopticText } from './components/CopticText';
import { lesson1, scriptLabS1Rows } from './data/lesson1';

type Screen = 'home' | 'lesson' | 'complete';

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [muted, setMuted] = useState(false);
  const [xp, setXp] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');

  const card = lesson1.cards[cardIndex];

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioService.setMuted(next);
  };

  const startLesson = () => {
    audioService.stopVoice();
    setCardIndex(0);
    setSelectedOption(null);
    setFeedback('');
    setScreen('lesson');
  };

  const handleAnswer = async (index: number) => {
    setSelectedOption(index);
    if (index === card.correctIndex) {
      setFeedback(`Correct — ${card.tip}`);
      await audioService.play('ui_tap_correct');
    } else {
      setFeedback(`Not quite — ${card.tip}`);
      await audioService.play('ui_tap_incorrect');
    }
  };

  const handleNext = async () => {
    audioService.stopVoice();
    if (cardIndex + 1 < lesson1.cards.length) {
      setCardIndex((i) => i + 1);
      setSelectedOption(null);
      setFeedback('');
    } else {
      setXp((total) => total + lesson1.xpReward);
      setScreen('complete');
      await audioService.play('ui_lesson_complete_short');
    }
  };

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '0 auto', padding: 24 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <strong>Learn Coptic</strong>
          <div style={{ fontSize: 12, opacity: 0.7 }}>XP: {xp}</div>
        </div>
        <button onClick={toggleMute}>{muted ? 'Unmute' : 'Mute'}</button>
      </header>

      {screen === 'home' && (
        <section style={{ border: '1px solid #ddd', borderRadius: 12, padding: 20 }}>
          <h1 style={{ marginTop: 0 }}>Bohairic Path</h1>
          <p style={{ opacity: 0.8 }}>
            Start with your first interactive card deck using your local placeholder audio.
          </p>
          <div style={{ border: '1px solid #eee', borderRadius: 10, padding: 16, marginBottom: 16 }}>
            <div style={{ fontWeight: 600 }}>{lesson1.title}</div>
            <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>
              {lesson1.cards.length} cards · +{lesson1.xpReward} XP
            </div>
          </div>
          <button onClick={startLesson} style={{ padding: '10px 18px', fontWeight: 600 }}>
            Start Lesson 1
          </button>
        </section>
      )}

      {screen === 'lesson' && card && (
        <section style={{ border: '1px solid #ddd', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 13, opacity: 0.7, marginBottom: 8 }}>
            Card {cardIndex + 1} of {lesson1.cards.length}
          </div>
          <p style={{ marginTop: 0 }}>{card.prompt}</p>

          <div style={{ textAlign: 'center', margin: '16px 0 8px' }}>
            <CopticText text={card.coptic} size={40} />
          </div>
          <div style={{ textAlign: 'center', opacity: 0.75, marginBottom: 16 }}>{card.transliteration}</div>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
            <button onClick={() => audioService.play(card.audioKey)}>Play Audio</button>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {card.options.map((option, idx) => (
              <button
                key={option}
                onClick={() => handleAnswer(idx)}
                style={{
                  padding: 12,
                  textAlign: 'left',
                  borderRadius: 8,
                  border: selectedOption === idx ? '2px solid #1b3a6b' : '1px solid #ccc',
                }}
              >
                {option}
              </button>
            ))}
          </div>

          {feedback && <p style={{ marginTop: 16, fontSize: 14 }}>{feedback}</p>}

          <details style={{ marginTop: 18 }}>
            <summary style={{ cursor: 'pointer', fontSize: 14 }}>
              View all {scriptLabS1Rows.length} Script Lab S.1 rows
            </summary>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: 10, display: 'grid', gap: 8 }}>
              {scriptLabS1Rows.map((row) => (
                <li
                  key={row.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 12px',
                    border: '1px solid #eee',
                    borderRadius: 8,
                  }}
                >
                  <CopticText text={row.coptic} size={22} />
                  <span style={{ fontSize: 13, opacity: 0.75 }}>{row.label}</span>
                </li>
              ))}
            </ul>
          </details>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
            <button
              onClick={() => {
                audioService.stopVoice();
                setScreen('home');
              }}
            >
              Back to Home
            </button>
            <button onClick={handleNext} disabled={selectedOption === null}>
              {cardIndex + 1 < lesson1.cards.length ? 'Next Card' : 'Finish Lesson'}
            </button>
          </div>
        </section>
      )}

      {screen === 'complete' && (
        <section style={{ border: '1px solid #ddd', borderRadius: 12, padding: 20, textAlign: 'center' }}>
          <h1 style={{ marginTop: 0 }}>Lesson Complete!</h1>
          <p>
            You earned +{lesson1.xpReward} XP (Total: {xp} XP).
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button onClick={startLesson}>Practice Again</button>
            <button onClick={() => setScreen('home')}>Back to Home</button>
          </div>
        </section>
      )}
    </main>
  );
}

export default App;
import { useEffect, useState } from 'react';

const LINES = [
  {
    id: 'welcome',
    rows: [
      [
        { text: 'Welcome' },
        { text: 'to' },
        { text: 'Leveraging', className: 'splash-highlight splash-highlight--leveraging' },
        { text: 'your' },
      ],
      [
        { text: 'Software', className: 'splash-highlight splash-highlight--software' },
        { text: 'Tour,' },
      ],
    ],
  },
  {
    id: 'in',
    tokens: [{ text: 'in' }],
  },
  {
    id: 'stack',
    tokens: [
      { text: 'Modern' },
      { text: 'tech' },
      { text: 'React', className: 'splash-tech splash-tech--react' },
      { text: ',', className: 'splash-word--punct' },
      { text: 'Next', className: 'splash-tech splash-tech--next' },
      { text: 'and' },
      { text: 'Node', className: 'splash-tech splash-tech--node' },
    ],
  },
];

const WORD_STAGGER_MS = 88;
const WORD_IN_MS = 420;
const WORD_OUT_MS = 300;
const LINE_HOLD_MS = 1500;
const OVERLAY_OUT_MS = 800;
const START_DELAY_MS = 350;
const LINE_GAP_MS = 100;

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function tokenCount(line) {
  if (line.rows) return line.rows.reduce((sum, row) => sum + row.length, 0);
  return line.tokens?.length ?? 0;
}

function lineDurations(count) {
  const stagger = Math.max(0, count - 1) * WORD_STAGGER_MS;
  return {
    enterMs: WORD_IN_MS + stagger,
    exitMs: WORD_OUT_MS + stagger * 0.6,
  };
}

function SplashWord({ token, index }) {
  return (
    <span
      className={`splash-word ${token.className ?? ''}`.trim()}
      style={{ '--word-i': index }}
    >
      {token.text}
    </span>
  );
}

function SplashLineTokens({ line }) {
  if (line.rows) {
    let wordIndex = 0;
    return (
      <span className="splash-words splash-words--multiline">
        {line.rows.map((row, rowIndex) => (
          <span key={rowIndex} className="splash-words-row">
            {row.map((token) => {
              const index = wordIndex;
              wordIndex += 1;
              return (
                <SplashWord
                  key={`${token.text}-${index}`}
                  token={token}
                  index={index}
                />
              );
            })}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className="splash-words">
      {line.tokens.map((token, index) => (
        <SplashWord key={`${token.text}-${index}`} token={token} index={index} />
      ))}
    </span>
  );
}

export default function SplashScreen({ onComplete }) {
  const [mounted, setMounted] = useState(true);
  const [overlayIn, setOverlayIn] = useState(false);
  const [overlayOut, setOverlayOut] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [linePhase, setLinePhase] = useState('idle');

  useEffect(() => {
    let active = true;

    (async () => {
      await wait(START_DELAY_MS);
      if (!active) return;
      setOverlayIn(true);

      for (let i = 0; i < LINES.length; i += 1) {
        if (!active) return;
        const { enterMs, exitMs } = lineDurations(tokenCount(LINES[i]));
        setLineIndex(i);
        setLinePhase('enter');
        await wait(enterMs);
        if (!active) return;
        setLinePhase('show');
        await wait(LINE_HOLD_MS);
        if (!active) return;
        setLinePhase('exit');
        await wait(exitMs);
        if (!active) return;
        setLinePhase('idle');
        await wait(LINE_GAP_MS);
      }

      if (!active) return;
      setLinePhase('idle');
      setOverlayOut(true);
      await wait(OVERLAY_OUT_MS);
      if (!active) return;
      setMounted(false);
      onComplete?.();
    })();

    return () => { active = false; };
  }, [onComplete]);

  if (!mounted) return null;

  const line = LINES[lineIndex];

  return (
    <div
      className={`splash-screen${overlayIn ? ' splash-screen--in' : ''}${overlayOut ? ' splash-screen--out' : ''}`}
      role="presentation"
      aria-hidden="true"
    >
      <div className="splash-screen__base" aria-hidden />
      <div className="splash-screen__aurora" aria-hidden />
      <div className="splash-screen__mesh" aria-hidden />
      <div className="splash-screen__grid" aria-hidden />
      <div className="splash-screen__vignette" aria-hidden />
      <div className="splash-screen__grain" aria-hidden />
      <div className="splash-orb splash-orb--a" aria-hidden />
      <div className="splash-orb splash-orb--b" aria-hidden />
      <div className="splash-orb splash-orb--c" aria-hidden />

      <div className="splash-screen__content">
        <p
          key={line.id}
          className={`splash-line splash-line--${linePhase}${line.id === 'in' ? ' splash-line--compact' : ''}${line.id === 'welcome' ? ' splash-line--welcome' : ''}`}
        >
          <span className="splash-line__inner">
            <SplashLineTokens line={line} />
          </span>
        </p>
        <div className="splash-progress" aria-hidden>
          {LINES.map((item, index) => (
            <span
              key={item.id}
              className="splash-progress__dot"
              style={{ animationDelay: `${index * 0.35}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
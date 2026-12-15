import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import Landscape from './Landscape';
import {
  APP_STORE_LIVE,
  APP_STORE_URL,
  WAITLIST_PATH,
} from './config';
import routine from './images/routine.png';
import selection from './images/selection.png';
import pause from './images/break.png';
import resume from './images/resume.png';
import quick from './images/quick.png';
import running from './images/running.png';
import './App.css';
import './Meadow.css';

const steps = [
  {
    name: 'Routine',
    title: 'Set your routine',
    image: routine,
    description:
      'Choose a schedule in Routines. Set the days and times you want to protect.',
  },
  {
    name: 'Shield',
    title: 'Choose what to shield',
    image: selection,
    description:
      'Pick apps or a saved group. FocusZone shields your selection while the routine is active.',
  },
  {
    name: 'Break',
    title: 'Take a breather',
    image: pause,
    description:
      'If your routine allows breaks, choose how long to lift its shields. Here we’ve picked five minutes.',
  },
  {
    name: 'Resume',
    title: 'Return to focus',
    image: resume,
    description:
      'When the break ends, your routine’s shields return automatically if the schedule is still active.',
  },
];

function QuickFocus({ onOpen }) {
  const dialog = useRef(null);
  const [showSession, setShowSession] = useState(false);

  function openPreview() {
    onOpen();
    setShowSession(false);
    dialog.current.showModal();
  }

  return (
    <>
      <button onClick={openPreview} aria-haspopup="dialog">
        Quick Focus ↗
      </button>
      <dialog ref={dialog} aria-label="Quick Focus">
        <div>
          <strong>Quick Focus</strong>
          <button aria-label="Close" onClick={() => dialog.current.close()}>
            ✕
          </button>
        </div>
        <p>
          For an unscheduled session, choose your apps and start a timer in
          Quick Focus.
        </p>
        <article>
          <img
            src={showSession ? running : quick}
            alt={showSession ? 'Quick Focus in progress' : 'Quick Focus setup'}
          />
        </article>
        <div>
          <button onClick={() => setShowSession(!showSession)}>
            {showSession ? '← Back to setup' : 'See running session →'}
          </button>
        </div>
      </dialog>
    </>
  );
}

export default function App() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stage = useRef(null);
  const current = steps[index];
  const last = index === steps.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setIndex(index + 1);
      if (index + 1 === steps.length - 1) setPlaying(false);
    }, 4400);
    return () => clearTimeout(timer);
  }, [index, playing]);

  function selectStep(next) {
    setPlaying(false);
    setIndex((next + steps.length) % steps.length);
  }

  function replay() {
    setIndex(0);
    setPlaying(true);
  }

  let action = index === 0 ? '▶ Play walkthrough' : '▶ Continue';
  if (playing) action = 'Ⅱ Pause';
  if (last) action = '↻ Replay';

  return (
    <div className="garden">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main-content').focus();
        }}
      >
        Skip to main content
      </a>
      <header>
        <b>
          <BrandLogo />
          FocusZone
        </b>
        <QuickFocus onOpen={() => setPlaying(false)} />
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="meadow" aria-label="App walkthrough">
          <Landscape />
          <div className="wrap">
            <div className="lead">
              <h1>
                Make room <br />
                for <em>focus.</em>
              </h1>
              <p>
                FocusZone shields distracting apps on your iPhone while you
                work. Take a timed break whenever you need one.
              </p>
              <div className="transport">
                <button
                  className="primary"
                  onClick={last ? replay : () => setPlaying(!playing)}
                >
                  {action}
                </button>
                <button
                  aria-label="Previous step"
                  onClick={() => selectStep(index - 1)}
                >
                  ←
                </button>
                <span>
                  0{index + 1} / 0{steps.length}
                </span>
                <button
                  aria-label="Next step"
                  onClick={() => selectStep(index + 1)}
                >
                  →
                </button>
                {!last && (
                  <button aria-label="Replay" onClick={replay}>
                    ↻
                  </button>
                )}
              </div>
            </div>
            <div className="stage" ref={stage}>
              <div className="device">
                <img
                  key={current.name}
                  src={current.image}
                  alt={current.title}
                />
              </div>
              <div role="status">
                <span className="tag" key={current.name}>
                  <BrandLogo />
                  {current.title}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="strip" aria-label="Walkthrough steps">
          {steps.map((step, position) => (
            <button
              key={step.name}
              aria-pressed={position === index}
              onClick={() => {
                selectStep(position);
                stage.current.scrollIntoView({ block: 'center' });
              }}
            >
              <span className="step-name">
                0{position + 1} / {step.name}
              </span>
              <b>{step.title}</b>
              {step.description}
            </button>
          ))}
        </section>
      </main>
      <footer>
        <span>
          FocusZone for iPhone ·{' '}
          {APP_STORE_LIVE ? (
            <a href={APP_STORE_URL}>Download on the App Store</a>
          ) : (
            <Link to={WAITLIST_PATH}>Join the waitlist</Link>
          )}
        </span>
        <nav aria-label="Support">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Use</Link>
          <Link to="/support">Support</Link>
        </nav>
      </footer>
    </div>
  );
}

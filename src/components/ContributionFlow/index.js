import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {ACTORS, STEPS, STAGES} from './steps';
import styles from './styles.module.css';

// Desktop grid position of each step (snaking left-right, right-left, left-right).
const POS = [[1,1],[1,3],[1,5],[3,5],[3,3],[3,1],[5,1],[5,3],[5,5]];
const ARROWS = [
  {r:1,c:2,t:'→'},{r:1,c:4,t:'→'},{r:2,c:5,t:'↓'},
  {r:3,c:4,t:'←'},{r:3,c:2,t:'←'},{r:4,c:1,t:'↓'},
  {r:5,c:2,t:'→'},{r:5,c:4,t:'→'},
];

function Diagram({filter, onPick}) {
  return (
    <div className={styles.diagram} role="group" aria-label="Contribution lifecycle diagram">
      {STEPS.map((s, i) => {
        const dim = filter !== 'all' && filter !== s.actor;
        return (
          <button
            key={s.title}
            type="button"
            data-actor={s.actor}
            className={clsx(styles.dnode, dim && styles.dim)}
            style={{'--r': POS[i][0], '--c': POS[i][1], '--stage': `var(--stage-${i + 1})`}}
            onClick={() => onPick(i)}>
            <span className={styles.dnum}>{i + 1}</span>
            <span className={styles.dtitle}>{s.title}</span>
            <span className={styles.dwho}>{ACTORS[s.actor].label}</span>
          </button>
        );
      })}
      {ARROWS.map((a) => (
        <span key={`${a.r}-${a.c}`} className={styles.darrow} style={{'--r': a.r, '--c': a.c}} aria-hidden="true">{a.t}</span>
      ))}
    </div>
  );
}

// A card in the middle of the screen for one step, with previous / next.
// Closes on Escape, the close button, or a click outside the card.
function StepCard({index, onClose, onGo}) {
  const s = STEPS[index];
  const actor = ACTORS[s.actor];
  const closeRef = useRef(null);
  const last = STEPS.length - 1;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && index < last) onGo(index + 1);
      if (e.key === 'ArrowLeft' && index > 0) onGo(index - 1);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, last, onClose, onGo]);

  useEffect(() => {
    if (closeRef.current) closeRef.current.focus();
  }, [index]);

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="step-card-title"
        style={{'--stage': `var(--stage-${index + 1})`}}
        onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={clsx(styles.navBtn, styles.navPrev)}
          onClick={() => onGo(index - 1)}
          disabled={index === 0}
          aria-label={index > 0 ? `Previous step: ${STEPS[index - 1].title}` : 'No previous step'}>
          ‹
        </button>
        <button
          type="button"
          className={clsx(styles.navBtn, styles.navNext)}
          onClick={() => onGo(index + 1)}
          disabled={index === last}
          aria-label={index < last ? `Next step: ${STEPS[index + 1].title}` : 'No next step'}>
          ›
        </button>

        <div className={styles.mHead}>
          <span className={styles.mNum}>{index + 1}</span>
          <span className={styles.mMeta}>
            <span className={styles.mStage}>Stage {s.stage} · {STAGES[s.stage]} · Step {index + 1} of {STEPS.length}</span>
            <span id="step-card-title" className={styles.mTitle}>{s.title}</span>
          </span>
          <button type="button" ref={closeRef} className={styles.mClose} onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className={styles.mBody}>
          <p className={styles.mWho} data-actor={s.actor}>
            <span className={styles.dot} />
            {actor.label}
          </p>
          <p className={styles.mSummary}>{s.summary}</p>
          <p className={styles.todoLabel}>What to do</p>
          <ul className={styles.todo}>
            {s.todo.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className={styles.links}>
            {s.links.map((l) => (
              <Link key={l.to} className={styles.linkBtn} to={l.to} onClick={onClose}>
                {l.label} →
              </Link>
            ))}
          </div>
        </div>
        <div className={styles.mFoot}>
          <div className={styles.mDots} role="group" aria-label="Go to step">
            {STEPS.map((x, i) => (
              <button
                key={x.title}
                type="button"
                className={clsx(styles.mDot, i === index && styles.mDotOn)}
                style={{'--stage': `var(--stage-${i + 1})`}}
                onClick={() => onGo(i)}
                aria-label={`Step ${i + 1}: ${x.title}`}
                aria-current={i === index ? 'step' : undefined}
              />
            ))}
          </div>
          <span className={styles.mHint}>Use ← → to move, Esc to close</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function ContributionFlow() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState('all');
  const lastTrigger = useRef(null);

  const openStep = (i) => {
    lastTrigger.current = document.activeElement;
    setActive(i);
  };
  const close = useCallback(() => {
    setActive(null);
    if (lastTrigger.current && lastTrigger.current.focus) lastTrigger.current.focus();
  }, []);
  const go = useCallback((i) => {
    if (i >= 0 && i < STEPS.length) setActive(i);
  }, []);

  return (
    <section id="how-contributions-work" className={styles.flow}>
      <div className="container">
        <h2 className={styles.heading}>How a contribution moves</h2>
        <p className={styles.lede}>
          Nine steps in three stages: <strong>before</strong>, <strong>during</strong> and <strong>after</strong> the meeting.
          Select a step to open it, then use the arrows to move through the rest. Pick a role to highlight its steps.
        </p>

        <div className={styles.controls}>
          <div className={styles.chips} role="group" aria-label="Highlight a role">
            <button
              type="button"
              className={clsx(styles.chip, filter === 'all' && styles.chipActive)}
              onClick={() => setFilter('all')}>
              Everyone
            </button>
            {Object.entries(ACTORS).map(([key, a]) => (
              <button
                key={key}
                type="button"
                data-actor={key}
                className={clsx(styles.chip, styles.actorChip, filter === key && styles.chipActive)}
                aria-pressed={filter === key}
                onClick={() => setFilter(filter === key ? 'all' : key)}>
                <span className={styles.dot} />
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.stageBar} aria-hidden="true">
          <span>1 · Before the meeting</span>
          <span>2 · During</span>
          <span>3 · After the meeting</span>
        </div>
        <Diagram filter={filter} onPick={openStep} />
        <p className={styles.footnote}>
          Nothing substantive goes into the working draft without a Working Group decision recorded in the minutes and on the GitHub issue.
        </p>
      </div>
      {active !== null && <StepCard index={active} onClose={close} onGo={go} />}
    </section>
  );
}

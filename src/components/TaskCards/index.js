import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from './styles.module.css';

/*
 * Task cards: a grid of "how do I…" cards. Selecting one opens its
 * instructions in a card in the middle of the screen, with previous / next.
 *
 *   <TaskCards groups={[{id: 'everyone', label: 'For everyone', colour: 'var(--stage-4)'}]}>
 *     <Task id="comment-on-an-issue" group="everyone" icon="💬" title="Comment on an issue"
 *           summary="Reply to a contribution or discussion" help={{label: 'Commenting', url: 'https://…'}}>
 *       1. Markdown instructions…
 *     </Task>
 *   </TaskCards>
 *
 * Each task keeps a stable id, so links such as overview#comment-on-an-issue open that card.
 */

// Marker component: TaskCards reads its props and children.
export function Task() {
  return null;
}

function TaskModal({tasks, index, groups, onClose, onGo}) {
  const t = tasks[index];
  const g = groups.find((x) => x.id === t.group) || {};
  const closeRef = useRef(null);
  const last = tasks.length - 1;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && index < last) onGo(index + 1);
      if (e.key === 'ArrowLeft' && index > 0) onGo(index - 1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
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
        aria-labelledby="task-card-title"
        style={{'--accent': t.colour || g.colour}}
        onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={clsx(styles.navBtn, styles.navPrev)}
          onClick={() => onGo(index - 1)}
          disabled={index === 0}
          aria-label={index > 0 ? `Previous: ${tasks[index - 1].title}` : 'No previous task'}>
          ‹
        </button>
        <button
          type="button"
          className={clsx(styles.navBtn, styles.navNext)}
          onClick={() => onGo(index + 1)}
          disabled={index === last}
          aria-label={index < last ? `Next: ${tasks[index + 1].title}` : 'No next task'}>
          ›
        </button>

        <div className={styles.mHead}>
          <span className={styles.mIcon} aria-hidden="true">{t.step || t.icon}</span>
          <span className={styles.mMeta}>
            <span className={styles.mGroup}>
              {g.label}
              {t.step ? ` · Step ${t.step} of ${t.steps}` : ''}
              {t.who ? ` · ${t.who}` : ''}
            </span>
            <span id="task-card-title" className={styles.mTitle}>{t.title}</span>
          </span>
          <button type="button" ref={closeRef} className={styles.mClose} onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className={clsx(styles.mBody, 'markdown')}>
          {t.summary && <p className={styles.mSummary}>{t.summary}</p>}
          {t.children}
          {t.help && (
            <p className={styles.help}>
              GitHub help:{' '}
              <a href={t.help.url} target="_blank" rel="noopener noreferrer">
                {t.help.label} ↗
              </a>
            </p>
          )}
        </div>
        <div className={styles.mFoot}>
          <span className={styles.mCount}>
            {index + 1} of {tasks.length}
          </span>
          <span className={styles.mHint}>Use ← → to move, Esc to close</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function TaskCards({groups, children}) {
  const tasks = React.Children.toArray(children)
    .filter((c) => React.isValidElement(c) && c.props && c.props.id)
    .map((c) => ({...c.props}));
  // Keep the order the groups are listed in, so previous / next follows the page.
  // Steps in a "flow" group are numbered and coloured start (amber) → finish (navy).
  const ordered = groups.flatMap((g) => {
    const items = tasks.filter((t) => t.group === g.id);
    return items.map((t, k) =>
      g.layout === 'flow'
        ? {...t, step: k + 1, steps: items.length, colour: `var(--stage-${items.length <= 1 ? 9 : Math.round(1 + (k * 8) / (items.length - 1))})`}
        : t,
    );
  });

  const {collectAnchor} = useBrokenLinks();
  ordered.forEach((t) => collectAnchor(t.id));
  groups.forEach((g) => collectAnchor(g.id));

  const [active, setActive] = useState(null);
  const trigger = useRef(null);

  const open = (i) => {
    trigger.current = document.activeElement;
    setActive(i);
  };
  const close = useCallback(() => {
    setActive(null);
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search);
    if (trigger.current && trigger.current.focus) trigger.current.focus();
  }, []);
  const go = useCallback((i) => {
    if (i >= 0 && i < ordered.length) setActive(i);
  }, [ordered.length]);

  // Keep the address in step with the open card, so it can be shared.
  useEffect(() => {
    if (active !== null) window.history.replaceState(null, '', `#${ordered[active].id}`);
  }, [active, ordered]);

  // Open the card named in the address (for example from a link on another page).
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const i = ordered.findIndex((t) => t.id === id);
      if (i >= 0) {
        setActive(i);
        const card = document.getElementById(id);
        if (card) card.scrollIntoView({block: 'center'});
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.wrap}>
      {groups.map((g) => {
        const items = ordered.filter((t) => t.group === g.id);
        if (!items.length) return null;
        return (
          <section key={g.id} className={styles.group} style={{'--accent': g.colour}}>
            <h2 className={styles.groupHead} id={g.id}>
              {g.label}
              {g.note && <span className={styles.groupNote}>{g.note}</span>}
            </h2>
            {g.intro && <p className={styles.groupIntro}>{g.intro}</p>}
            {g.layout === 'flow' ? (
              <ol className={styles.flow}>
                {items.map((t) => {
                  const i = ordered.indexOf(t);
                  return (
                    <li key={t.id} className={styles.fstep} style={{'--stage': t.colour}}>
                      <button id={t.id} type="button" className={styles.fcard} onClick={() => open(i)} aria-haspopup="dialog">
                        <span className={styles.fnum}>{t.step}</span>
                        <span className={styles.ftitle}>{t.title}</span>
                        {t.who && <span className={styles.fwho}>{t.who}</span>}
                        {t.summary && <span className={styles.fsummary}>{t.summary}</span>}
                        <span className={styles.open}>Show me how →</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            ) : (
            <div className={styles.grid}>
              {items.map((t) => {
                const i = ordered.indexOf(t);
                return (
                  <button key={t.id} id={t.id} type="button" className={styles.card} onClick={() => open(i)} aria-haspopup="dialog">
                    <span className={styles.icon} aria-hidden="true">{t.icon}</span>
                    <span className={styles.title}>{t.title}</span>
                    {t.summary && <span className={styles.summary}>{t.summary}</span>}
                    <span className={styles.open}>Show me how →</span>
                  </button>
                );
              })}
            </div>
            )}
          </section>
        );
      })}

      {/* The full instructions are also in the page (hidden), so site search can find them. */}
      <div hidden>
        {ordered.map((t) => (
          <div key={t.id}>
            <h3>{t.title}</h3>
            {t.children}
          </div>
        ))}
      </div>

      {active !== null && <TaskModal tasks={ordered} index={active} groups={groups} onClose={close} onGo={go} />}
    </div>
  );
}

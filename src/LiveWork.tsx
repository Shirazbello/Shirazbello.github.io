import { useCallback, useEffect, useRef, useState } from "react";
import type { LiveWork as LiveWorkItem } from "./types";
import { Icon } from "./icons";
import "./livework.css";

const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

/** Browser-window frame around a screenshot, or a generated cover when there is no screenshot. */
function BrowserFrame({ item, large = false }: { item: LiveWorkItem; large?: boolean }) {
  const host = hostOf(item.url);
  return (
    <div className={`browser ${large ? "browser-lg" : ""}`}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">
          <Icon name="lock" size={11} />
          {host}
        </span>
      </div>
      <div className="browser-view">
        {item.image ? (
          <img
            src={item.image}
            alt={`Screenshot of ${item.name}`}
            loading="lazy"
            decoding="async"
            width={1440}
            height={900}
          />
        ) : (
          <div className="cover" role="img" aria-label={`${item.name} — ${item.category}`}>
            <span className="cover-cat">{item.category}</span>
            <span className="cover-name">{item.name}</span>
            <span className="cover-host">{host}</span>
            {item.access === "restricted" && (
              <span className="cover-lock">
                <Icon name="lock" size={13} /> Login-protected client system
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function VisitLink({ item, className = "" }: { item: LiveWorkItem; className?: string }) {
  return (
    <a className={`visit ${className}`} href={item.url} target="_blank" rel="noreferrer">
      Visit {hostOf(item.url)} <Icon name="arrowUpRight" size={14} />
    </a>
  );
}

function PreviewDialog({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: LiveWorkItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const item = index === null ? null : items[index];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onNavigate]);

  return (
    <dialog
      ref={ref}
      className="preview-dialog"
      aria-labelledby="preview-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {item && index !== null && (
        <div className="preview">
          <div className="preview-top">
            <span className="preview-count">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <div className="preview-nav">
              <button
                className="icon-btn"
                onClick={() => onNavigate((index - 1 + items.length) % items.length)}
                aria-label="Previous project"
              >
                <Icon name="chevronLeft" />
              </button>
              <button
                className="icon-btn"
                onClick={() => onNavigate((index + 1) % items.length)}
                aria-label="Next project"
              >
                <Icon name="chevronRight" />
              </button>
              <button className="icon-btn" onClick={onClose} aria-label="Close preview">
                <Icon name="close" />
              </button>
            </div>
          </div>

          <div className="preview-body">
            <BrowserFrame item={item} large />
            <div className="preview-info">
              <p className="work-cat">
                {item.category} <span aria-hidden="true">·</span> {item.role}
              </p>
              <h3 id="preview-title">{item.name}</h3>
              <p className="work-client">for {item.client}</p>
              <p className="preview-summary">{item.summary}</p>
              <ul className="preview-points">
                {item.highlights.map((h) => (
                  <li key={h}>
                    <Icon name="check" size={16} /> {h}
                  </li>
                ))}
              </ul>
              <ul className="tags" aria-label="Technologies">
                {item.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="preview-actions">
                <a className="btn btn-primary" href={item.url} target="_blank" rel="noreferrer">
                  Open live site <Icon name="arrowUpRight" size={16} />
                </a>
                {item.access === "restricted" && (
                  <span className="access-note">
                    <Icon name="lock" size={14} /> Client login required
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function LiveWork({ items, index: sectionIndex }: { items: LiveWorkItem[]; index: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  if (items.length === 0) return null;

  return (
    <section id="work" className="section">
      <div className="container">
        <header className="section-head reveal">
          <span className="section-index">{sectionIndex}</span>
          <h2>Live work</h2>
          <p className="section-kicker">
            Production systems I've designed and built for clients — in use today. Select a preview for details.
          </p>
        </header>

        <div className="work-grid">
          {items.map((item, i) => (
            <article key={item.url} className={`work reveal ${i === 0 ? "work-lead" : ""}`}>
              <button
                className="work-preview"
                onClick={() => setOpen(i)}
                aria-label={`Preview ${item.name}`}
              >
                <BrowserFrame item={item} />
                <span className="work-preview-hint" aria-hidden="true">
                  <Icon name="expand" size={14} /> Preview
                </span>
              </button>
              <div className="work-info">
                <p className="work-cat">
                  {item.category} <span aria-hidden="true">·</span> {item.role}
                </p>
                <h3>{item.name}</h3>
                <p className="work-client">for {item.client}</p>
                <p className="work-summary">{item.summary}</p>
                <ul className="tags" aria-label="Technologies">
                  {item.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="work-foot">
                  <VisitLink item={item} />
                  {item.access === "restricted" && (
                    <span className="access-note" title="Login-protected client system">
                      <Icon name="lock" size={13} /> Client login
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <PreviewDialog items={items} index={open} onClose={close} onNavigate={setOpen} />
    </section>
  );
}

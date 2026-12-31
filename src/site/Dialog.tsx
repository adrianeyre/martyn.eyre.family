import type { ReactNode } from 'react';

/** Native <dialog>, opened by any button with commandfor={id}. It keeps focus inside and closes on Escape. */
export function Dialog({
  id,
  title,
  small,
  children,
}: {
  id: string;
  title: string;
  small?: boolean;
  children: ReactNode;
}) {
  return (
    <dialog
      id={id}
      className={small ? 'dialog dialog-small' : 'dialog'}
      aria-labelledby={`${id}-title`}
      closedby="any"
    >
      <div className="dialog-head">
        <h2 id={`${id}-title`}>{title}</h2>
        <button
          className="icon-button"
          type="button"
          command="close"
          commandfor={id}
          aria-label={`Close ${title.toLowerCase()}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      {/* Focusable, so that a long text can be scrolled with the keyboard. */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <section className="dialog-body" aria-labelledby={`${id}-title`} tabIndex={0}>
        {children}
      </section>
      <div className="dialog-foot">
        <button className="button" type="button" command="close" commandfor={id}>
          Close
        </button>
      </div>
    </dialog>
  );
}

/** A link that opens a new tab, and says so. */
export function NewTab({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener">
      {children} <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  );
}

import { useEffect, useId, useRef, useState } from 'react';

export default function Dialog({ title, children, confirmLabel, onConfirm, onDismiss, confirmDisabled }) {
  const dialog = useRef(null);
  const titleId = useId();
  const descriptionId = useId();
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  async function handleConfirm() {
    if (!onConfirm) return;
    setBusy(true);
    onDismiss?.();
    try {
      await onConfirm();
    } catch (error) {
      console.error(error);
    } finally {
      setBusy(false);
    }
  }

  const disabled = confirmDisabled || busy;

  return (
    <dialog ref={dialog} className="dialog card" aria-labelledby={titleId} aria-describedby={descriptionId} onCancel={event => { event.preventDefault(); onDismiss(); }}>
      <h2 id={titleId}>{title}</h2>
      <div id={descriptionId} className="dialog-description">{children}</div>
      <div className="button-group dialog-actions">
        <button type="button" className="button button-secondary" autoFocus disabled={busy} onClick={onDismiss}>Cancel</button>
        <button type="button" className="button button-primary" disabled={disabled} onClick={handleConfirm}>
          {busy ? 'Saving…' : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
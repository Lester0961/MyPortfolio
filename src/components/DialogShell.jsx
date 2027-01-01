import { useEffect, useRef } from "react";
import { X } from "@phosphor-icons/react";

export function DialogShell({
  title,
  subtitle,
  className = "",
  trigger,
  onClose,
  children,
}) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector("[data-dialog-close]")?.focus({ preventScroll: true });
    return () => {
      if (dialog.open) dialog.close();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [trigger]);
  return (
    <dialog
      ref={dialogRef}
      className={`pf-dialog ${className}`}
      aria-labelledby="active-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="pf-dialog-panel">
        <header className="pf-dialog-header">
          <div>
            <h2 id="active-dialog-title">{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button
            type="button"
            className="pf-dialog-close"
            data-dialog-close
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X aria-hidden="true" />
          </button>
        </header>
        <div className="pf-dialog-body">{children}</div>
      </div>
    </dialog>
  );
}

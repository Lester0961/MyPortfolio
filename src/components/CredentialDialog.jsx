import { DialogShell } from "./DialogShell";

export function CredentialDialog({ credential, trigger, onClose }) {
  const image = credential.image;
  return (
    <DialogShell
      title={credential.title}
      subtitle={credential.subtitle}
      className="pf-image-dialog"
      trigger={trigger}
      onClose={onClose}
    >
      <img
        className="pf-viewer-image"
        src={image.fullSrc}
        width={image.fullWidth}
        height={image.fullHeight}
        alt={image.alt}
      />
      <p className="pf-viewer-caption">
        Issued {credential.issued} · Valid until {credential.expires}
      </p>
    </DialogShell>
  );
}

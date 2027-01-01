import { DialogShell } from "./DialogShell";

export function ImageDialog({ item, trigger, onClose }) {
  const image = item.image;
  return (
    <DialogShell
      title={item.label}
      className="pf-image-dialog"
      trigger={trigger}
      onClose={onClose}
    >
      <img
        className="pf-viewer-image"
        src={image.fullSrc || image.src}
        width={image.fullWidth || image.width}
        height={image.fullHeight || image.height}
        alt={image.alt}
      />
      <p className="pf-viewer-caption">{item.caption}</p>
    </DialogShell>
  );
}

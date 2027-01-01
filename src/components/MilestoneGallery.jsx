import { useState } from "react";
import { MagnifyingGlassPlus } from "@phosphor-icons/react";

export function MilestoneGallery({ items, onOpenImage }) {
  const [activeId, setActiveId] = useState(items[0].id);
  const active = items.find((item) => item.id === activeId) || items[0];
  const image = active.image;
  return (
    <div className="pf-gallery">
      <button
        type="button"
        className="pf-gallery-open"
        data-kind={active.kind === "photograph" ? "portrait" : "screen"}
        aria-label={`Expand ${active.label.toLowerCase()} image`}
        onClick={(event) => onOpenImage(active, event.currentTarget)}
      >
        <img
          key={active.id}
          className="pf-gallery-image"
          src={image.src}
          srcSet={image.srcSet}
          sizes="(max-width: 900px) calc(100vw - 88px), 560px"
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
        />
        <span>
          Expand image <MagnifyingGlassPlus aria-hidden="true" />
        </span>
      </button>
      <div
        className="pf-gallery-choices"
        role="group"
        aria-label="SISP project images"
      >
        {items.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={activeId === item.id}
            aria-controls="thesis-gallery-caption"
            onClick={() => setActiveId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p
        className="pf-gallery-caption"
        id="thesis-gallery-caption"
        aria-live="polite"
      >
        {active.caption}
      </p>
    </div>
  );
}

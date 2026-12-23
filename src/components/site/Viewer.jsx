import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import "./Viewer.scss";
import Icon from "./Icon";

// Full-screen photo viewer. Photos are { src, alt, title?, text? }.
// Open it with ref.current.open(index).
const Viewer = forwardRef(function Viewer({ photos }, ref) {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index] ?? photos[0];
  const step = (by) => setIndex((i) => (i + by + photos.length) % photos.length);

  useImperativeHandle(ref, () => ({
    open: (i) => {
      setIndex(i);
      dialogRef.current.showModal();
    },
  }));

  return (
    <dialog
      ref={dialogRef}
      className="viewer"
      aria-label="Photo viewer"
      onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <figure>
        <img src={photo.src} alt={photo.alt} />
        <figcaption aria-live="polite">
          {photo.title && <strong>{photo.title}</strong>}
          {photo.text ?? photo.alt}
        </figcaption>
      </figure>
      <button
        type="button"
        className="viewer__close"
        aria-label="Close"
        onClick={() => dialogRef.current.close()}
      >
        <Icon name="close" />
      </button>
      <button type="button" className="viewer__prev" aria-label="Previous photo" onClick={() => step(-1)}>
        <Icon name="left" />
      </button>
      <button type="button" className="viewer__next" aria-label="Next photo" onClick={() => step(1)}>
        <Icon name="right" />
      </button>
    </dialog>
  );
});

export default Viewer;

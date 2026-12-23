import { useRef } from "react";
import "./PhotoWall.scss";
import Viewer from "./Viewer";

// Photos are dealt out one per column. `whole` keeps each photo's own shape,
// for posters whose edges carry text. `template` sets uneven column widths, so
// a row of photos with different shapes can share one height.
const PhotoWall = ({ photos, columns = 4, template, whole = false, drift = false }) => {
  const viewerRef = useRef(null);
  const count = Math.min(columns, photos.length);
  const dealt = Array.from({ length: count }, (_, column) =>
    photos.map((photo, i) => ({ ...photo, i })).filter(({ i }) => i % count === column)
  );

  return (
    <>
      <div
        className="wall"
        style={{ "--columns": count, "--template": template }}
        data-whole={whole || undefined}
        data-drift={drift || undefined}
      >
        {dealt.map((column, c) => (
          <ul key={c}>
            {column.map((photo) => (
              <li key={photo.src}>
                <button type="button" onClick={() => viewerRef.current.open(photo.i)}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <Viewer ref={viewerRef} photos={photos} />
    </>
  );
};

export default PhotoWall;

import { useState } from "react";
import "./VideoCard.scss";

// Shows the thumbnail only; YouTube loads when someone presses play.
const VideoCard = ({ id, title }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="video">
      <div className="video__frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
              <circle cx="40" cy="40" r="40" />
              <path d="M33 26l22 14-22 14z" />
            </svg>
          </button>
        )}
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
};

export default VideoCard;

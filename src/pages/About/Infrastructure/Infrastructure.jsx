import { useRef } from "react";
import "./Infrastructure.scss";
import Page from "../../../components/site/Page";
import VideoCard from "../../../components/site/VideoCard";
import Viewer from "../../../components/site/Viewer";
import useActiveChild from "../../../components/site/useActiveChild";
import { CAMPUS_FIGURES, PLACES } from "../../../content/campus";
import aerial from "../../../assets/home/aerial.webp";

const WALK = [
  {
    src: aerial,
    alt: "The campus seen from the air",
    title: "The campus from above",
    text: "Three wings around a central lawn, in C-Sector, Talwandi.",
  },
  ...PLACES.flatMap((place) =>
    place.photos.map((photo, i) => ({
      ...photo,
      title: place.title,
      text: i === 0 ? place.line : photo.alt,
    }))
  ),
];

const Infrastructure = () => {
  const viewerRef = useRef(null);
  const [listRef, active] = useActiveChild();
  const openPhoto = (src) => viewerRef.current.open(WALK.findIndex((photo) => photo.src === src));

  return (
    <Page
      title="Walk around the campus"
      lede="Eight stops, from the library to the canteen. Scroll to walk through them, or see it all full screen."
      photo={aerial}
      photoAlt="The campus seen from the air: three wings around a central lawn"
      end={
        <section className="band" data-tint="night">
          <div className="site-wrap campus-film">
            <h2 className="site-h2">See it on film</h2>
            <VideoCard id="kJ9a-9YEyT0" title="Emmanuel Mission School video, 2019-20" />
          </div>
        </section>
      }
      actions={
        <button type="button" className="site-btn" onClick={() => viewerRef.current.open(0)}>
          Start the photo tour
        </button>
      }
    >
      <section className="figures" aria-label="The campus in numbers">
        <dl className="site-wrap">
          {CAMPUS_FIGURES.map((figure) => (
            <div key={figure.label}>
              <dd>{figure.value}</dd>
              <dt>{figure.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="walk">
        <nav className="walk__nav" aria-label="Places on campus">
          <ul style={{ "--stop": active }}>
            {PLACES.map((place, i) => (
              <li key={place.id}>
                <a href={`#${place.id}`} aria-current={i === active ? "location" : undefined}>
                  {place.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div ref={listRef} className="walk__stops">
          {PLACES.map((place) => (
            <article key={place.id} id={place.id} className="stop">
              <div className="stop__photos" data-count={place.photos.length}>
                {place.photos.map((photo) => (
                  <button key={photo.src} type="button" onClick={() => openPhoto(photo.src)}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </button>
                ))}
              </div>
              <div className="stop__text">
                <div>
                  <h2>{place.title}</h2>
                  <p className="site-lede">{place.line}</p>
                </div>
                <div className="prose">
                  {place.body}
                  <ul>
                    {place.facts.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Viewer ref={viewerRef} photos={WALK} />
    </Page>
  );
};

export default Infrastructure;

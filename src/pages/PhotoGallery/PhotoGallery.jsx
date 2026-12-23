import { useState } from "react";
import { Link } from "react-router-dom";
import "./PhotoGallery.scss";
import { fetchGallery, GALLERY } from "../../api/content";
import Page from "../../components/site/Page";
import PhotoWall from "../../components/site/PhotoWall";
import useRemote from "../../components/site/useRemote";
import { ALBUMS } from "../../content/photos";

const loadAcademics = () => fetchGallery(GALLERY.academics);
const loadCulture = () => fetchGallery(GALLERY.culture);
const loadLittleChamps = () => fetchGallery(GALLERY.littleChamps);

const PhotoGallery = () => {
  const academics = useRemote(loadAcademics, ALBUMS.academics);
  const culture = useRemote(loadCulture, ALBUMS.culture);
  const littleChamps = useRemote(loadLittleChamps, ALBUMS.littleChamps);
  const [album, setAlbum] = useState("all");

  const albums = [
    { id: "academics", title: "Learning", photos: academics },
    { id: "culture", title: "Culture and events", photos: culture },
    { id: "sports", title: "Sports and NCC", photos: ALBUMS.sports },
    { id: "littleChamps", title: "Little Champs", photos: littleChamps },
  ];
  // "All" mixes the albums, so the wall doesn't read as four blocks.
  const longest = Math.max(...albums.map((item) => item.photos.length));
  const all = Array.from({ length: longest }, (_, i) => albums.map((item) => item.photos[i]))
    .flat()
    .concat(ALBUMS.campus)
    .filter(Boolean);
  const photos = album === "all" ? all : albums.find((item) => item.id === album).photos;

  return (
    <Page
      title="Photo gallery"
      lede="Assemblies, experiments, tournaments and tricycles. Choose an album, or open any photo to look closer."
      sky="dusk"
    >
      <section className="band">
        <div className="site-wrap">
          <div className="albums" role="group" aria-label="Albums">
            {[{ id: "all", title: "All photos" }, ...albums].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={album === item.id}
                onClick={() => setAlbum(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <PhotoWall key={album} photos={photos} />
          <p className="band__foot">
            <Link to="/about/infrastructure" className="site-link">
              Take the campus photo tour
            </Link>
          </p>
        </div>
      </section>
    </Page>
  );
};

export default PhotoGallery;

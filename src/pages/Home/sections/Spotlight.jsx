import { Link } from "react-router-dom";
import { fetchGallery, GALLERY } from "../../../api/content";
import PhotoWall from "../../../components/site/PhotoWall";
import useRemote from "../../../components/site/useRemote";
import aerial from "../../../assets/home/aerial.webp";
import assembly from "../../../assets/home/assembly.webp";
import badminton from "../../../assets/home/badminton.webp";
import basketball from "../../../assets/home/basketball.webp";
import books from "../../../assets/home/books.webp";
import cadets from "../../../assets/home/cadets.webp";
import lifting from "../../../assets/home/lifting.webp";
import pencil from "../../../assets/home/pencil.webp";
import recital from "../../../assets/home/recital.webp";
import salute from "../../../assets/home/salute.webp";
import stargazing from "../../../assets/home/stargazing.webp";
import study from "../../../assets/home/study.webp";

// Dealt out one per column, so every fourth photo lands in the same column.
const PHOTOS = [
  { src: assembly, alt: "The whole school lined up at morning assembly" },
  { src: salute, alt: "A cadet saluting on parade" },
  { src: aerial, alt: "The campus seen from the air" },
  { src: stargazing, alt: "Two students beside a star gazing poster at night" },
  { src: books, alt: "A student taking notes at a book display" },
  { src: basketball, alt: "A basketball tip-off" },
  { src: recital, alt: "A student reciting an English poem" },
  { src: lifting, alt: "A student weightlifting in the gym" },
  { src: pencil, alt: "A Little Champs boy with a school bag" },
  { src: cadets, alt: "Cadets standing in a line on the lawn" },
  { src: badminton, alt: "A student about to serve in badminton" },
  { src: study, alt: "Girls writing at their desks" },
];

const loadSpotlight = () => fetchGallery(GALLERY.spotlight);

const Spotlight = () => {
  const photos = useRemote(loadSpotlight, PHOTOS);

  return (
    <section className="spot">
      <div className="site-wrap">
        <div className="spot__head">
          <h2 className="site-h2">Emmanuel in the spotlight</h2>
          <Link to="/photo-gallery" className="site-link">
            Open the photo gallery
          </Link>
        </div>
        <PhotoWall photos={photos} drift />
      </div>
    </section>
  );
};

export default Spotlight;

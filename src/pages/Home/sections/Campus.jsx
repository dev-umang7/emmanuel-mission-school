import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import Icon from "../../../components/site/Icon";
import canteen from "../../../assets/site/canteen.webp";
import computerLab from "../../../assets/site/computer-lab.webp";
import laboratory from "../../../assets/site/laboratory.webp";
import library from "../../../assets/site/library.webp";
import medical from "../../../assets/site/medical.webp";
import music from "../../../assets/site/music.webp";
import playground from "../../../assets/site/playground.webp";
import smartClass from "../../../assets/site/smart-class.webp";

const PLACES = [
  { id: "library", title: "Library", img: library },
  { id: "computer-lab", title: "Computer lab", img: computerLab },
  { id: "laboratories", title: "Laboratories", img: laboratory },
  { id: "playgrounds", title: "Playgrounds", img: playground },
  { id: "classrooms", title: "Classrooms", img: smartClass },
  { id: "music-room", title: "Music rooms", img: music },
  { id: "medical_room", title: "Medical room", img: medical },
  { id: "canteen", title: "Canteen", img: canteen },
];

const Campus = () => {
  const railRef = useRef(null);
  const [edge, setEdge] = useState("start");

  useEffect(() => {
    const rail = railRef.current;
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      if (rail.scrollLeft < 8) setEdge("start");
      else if (rail.scrollLeft > max - 8) setEdge("end");
      else setEdge(null);
    };
    update();
    rail.addEventListener("scroll", update, { passive: true });
    return () => rail.removeEventListener("scroll", update);
  }, []);

  const move = (direction) => {
    const step = railRef.current.children[1].offsetLeft - railRef.current.children[0].offsetLeft;
    railRef.current.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section className="campus" id="campus">
      <div className="site-wrap campus__head">
        <div>
          <h2 className="site-h2">Walk around the campus</h2>
          <Link to="/about/infrastructure" className="site-link">
            Take the full tour
          </Link>
        </div>
        <div className="campus__buttons">
          <button
            type="button"
            aria-label="Previous place"
            disabled={edge === "start"}
            onClick={() => move(-1)}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            aria-label="Next place"
            disabled={edge === "end"}
            onClick={() => move(1)}
          >
            <Icon name="right" />
          </button>
        </div>
      </div>

      <ul ref={railRef} className="campus__rail">
        {PLACES.map((place) => (
          <li key={place.id}>
            <HashLink to={`/about/infrastructure#${place.id}`} className="campus__card">
              <img src={place.img} alt="" width="554" height="292" loading="lazy" />
              <span>{place.title}</span>
            </HashLink>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Campus;

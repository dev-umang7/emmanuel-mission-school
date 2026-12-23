import { Link } from "react-router-dom";
import useActiveChild from "../../../components/site/useActiveChild";
import classroom from "../../../assets/home/class.webp";
import lab from "../../../assets/home/lab.webp";
import art from "../../../assets/home/art.webp";
import sprint from "../../../assets/home/sprint.webp";

const PILLARS = [
  {
    title: "Individual attention",
    text: "Teachers know how each student learns, and shape their support around it, in a classroom that feels safe and encouraging.",
    link: "How we give individual attention",
    url: "/academics/individual-attention",
    img: classroom,
    alt: "A student writing at a desk in a full classroom",
  },
  {
    title: "Innovation in education",
    text: "Visualisation, flashcards, storytelling and active participation turn a lesson into something students take part in.",
    link: "How we teach differently",
    url: "/academics/innovation-education",
    img: art,
    alt: "A student colouring a bright chart by hand",
  },
  {
    title: "Hands-on method",
    text: "We follow the Board’s curriculum, then let students do it for themselves: in the lab, on the field and on the stage.",
    link: "What hands-on learning looks like",
    url: "/academics/hands-on-method",
    img: lab,
    alt: "Students gathered around a teacher and a microscope",
  },
  {
    title: "Sports & games",
    text: "Experienced coaches train students in outdoor and indoor games, for fitness first and for medals after that.",
    link: "See sports and games",
    url: "/academics/sports-games",
    img: sprint,
    alt: "Boys sprinting across the school lawn",
  },
];

const Pillars = () => {
  const [listRef, active] = useActiveChild();

  return (
    <section className="pillars">
      <div className="site-wrap">
        <h2 className="site-h2 pillars__title">More than what’s in the textbook</h2>
        <div className="pillars__grid">
          <ul ref={listRef} className="pillars__list">
            {PILLARS.map((pillar) => (
              <li key={pillar.url} className="pillars__item">
                <img src={pillar.img} alt={pillar.alt} loading="lazy" />
                <h3>{pillar.title}</h3>
                <p className="site-lede">{pillar.text}</p>
                <Link to={pillar.url} className="site-link">
                  {pillar.link}
                </Link>
              </li>
            ))}
          </ul>
          <div className="pillars__stage" aria-hidden="true">
            {PILLARS.map((pillar, i) => (
              <img
                key={pillar.url}
                src={pillar.img}
                alt=""
                data-open={i <= active || undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pillars;

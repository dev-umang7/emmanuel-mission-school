import { Link } from "react-router-dom";
import "./About.scss";
import Page from "../../components/site/Page";
import Points from "../../components/site/Points";
import aerial from "../../assets/home/aerial.webp";
import cadets from "../../assets/home/cadets.webp";
import corridor from "../../assets/home/corridor.webp";
import trophy from "../../assets/home/trophy.webp";
import yoga from "../../assets/site/yoga.webp";

const AIMS = [
  {
    title: "Learning that is fun and valued",
    text: "An environment where teaching and learning are enjoyed, and where growth and accomplishments are encouraged and celebrated.",
  },
  {
    title: "Lively, enquiring minds",
    text: "Students who ask questions, and who gain knowledge that equips them for lifelong learning.",
  },
  {
    title: "Potential, reached in many ways",
    text: "Achievement through academic, social and cultural experiences, and through sport.",
  },
  {
    title: "Confidence and self-reliance",
    text: "An understanding of spiritual and moral values, and new challenges that build confidence.",
  },
  {
    title: "A sense of the wider world",
    text: "Awareness of the world we live in, and appreciation of how people and nations depend on each other.",
  },
];

const VALUES = [
  "Honesty, loyalty and reliability",
  "Respect for all",
  "Self-discipline, commitment and responsibility for one’s own actions",
  "Punctuality and good attendance",
  "Sincerity, integrity and teamwork",
  "Courteous behaviour and smart appearance",
  "Respect and care for the environment in which we live and work",
  "God-fearing, humble and compassionate",
];

const TILES = [
  { url: "/about/infrastructure", title: "Walk around the campus", img: aerial },
  { url: "/about/our-team", title: "Meet our teachers", img: yoga },
  { url: "/about/achievements", title: "See what students have won", img: trophy },
];

const About = () => (
  <Page
    title="About the school"
    lede="Emmanuel Mission School is a CBSE school in Talwandi, Kota, part of a family of schools that began with one in 1967."
    photo={cadets}
    photoAlt="Cadets standing in line on the school lawn"
    sky="dawn"
  >
    <section className="band">
      <div className="site-wrap about-mission">
        <p className="pull">
          We believe that every person is created by God and has an inherent personal worth.
        </p>
        <div className="prose">
          <h2>Our mission</h2>
          <p>
            Our goal is to impart wisdom through quality education and high moral values, and to
            identify and develop the unique talents of each individual in an open and positive
            learning environment.
          </p>
          <p>
            We help each student realise their full potential, and instil in them the desire to
            impact the world for good by reaching out to others in love and service.
          </p>
        </div>
      </div>
    </section>

    <section className="band" data-tint="sky">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">What we aim for</h2>
        </div>
        <Points items={AIMS} columns={3} />
      </div>
    </section>

    <section className="band">
      <div className="site-wrap about-values">
        <div>
          <h2 className="site-h2">What we value</h2>
          <img
            src={corridor}
            alt="Two students laughing on their way to class"
            width="325"
            height="411"
            loading="lazy"
          />
        </div>
        <ul>
          {VALUES.map((value) => (
            <li key={value}>{value}</li>
          ))}
        </ul>
      </div>
    </section>

    <section className="about-tiles" aria-label="Explore the school">
      {TILES.map((tile) => (
        <Link key={tile.url} to={tile.url}>
          <img src={tile.img} alt="" loading="lazy" />
          <span>{tile.title}</span>
        </Link>
      ))}
    </section>
  </Page>
);

export default About;

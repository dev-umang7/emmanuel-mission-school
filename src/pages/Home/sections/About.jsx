import { Link } from "react-router-dom";
import chairman from "../../../assets/site/chairman.webp";
import president from "../../../assets/site/president.webp";
import corridor from "../../../assets/home/corridor.webp";
import trophy from "../../../assets/home/trophy.webp";
import prayer from "../../../assets/home/prayer.webp";

const LEADERS = [
  {
    name: "Late Archbishop Dr. M. A. Thomas",
    role: "Founder Chairman",
    link: "Read the chairman’s vision",
    url: "/about/chairman",
    img: chairman,
  },
  {
    name: "Bishop Dr. Samuel A. Thomas",
    role: "President & CEO",
    link: "Read the president’s message",
    url: "/about/presidentCEO",
    img: president,
  },
];

const About = () => (
  <section className="about">
    <div className="site-wrap about__grid">
      <div className="about__text">
        <h2 className="site-h2">Come forth to learn</h2>
        <p className="site-lede">
          Those words are on our crest. For over 40 years Emmanuel schools have taught young boys
          and girls to be curious, to work together, and to lead.
        </p>
        <p className="site-lede">
          Here that means tailored attention and interactive lessons, serious coaching in sport, and
          libraries and computer labs that students really use.
        </p>
        <Link to="/about/why-us" className="site-link">
          Why families choose us
        </Link>
      </div>

      <div className="about__photos">
        <img
          src={prayer}
          alt="Students with folded hands during morning prayer"
          width="704"
          height="398"
          loading="lazy"
        />
        <img
          src={corridor}
          alt="Two students laughing on their way to class"
          width="325"
          height="411"
          loading="lazy"
        />
        <img
          src={trophy}
          alt="A student holding up a trophy and a medal"
          width="325"
          height="411"
          loading="lazy"
        />
      </div>

      <ul className="about__leaders">
        {LEADERS.map((leader) => (
          <li key={leader.url}>
            <img src={leader.img} alt="" width="120" height="120" loading="lazy" />
            <div>
              <h3>{leader.name}</h3>
              <p>{leader.role}</p>
              <Link to={leader.url} className="site-link">
                {leader.link}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;

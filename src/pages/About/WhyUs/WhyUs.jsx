import { Link } from "react-router-dom";
import "./WhyUs.scss";
import Page from "../../../components/site/Page";
import chemistry from "../../../assets/site/chemistry.webp";
import assembly from "../../../assets/home/assembly.webp";
import symbols from "../../../assets/site/symbols.webp";
import trophy from "../../../assets/home/trophy.webp";

const CHAPTERS = [
  {
    word: "Explore",
    img: chemistry,
    alt: "A student in a lab coat studying a flask",
    text: [
      "Education here goes beyond conventional schooling. We want every student who enters the school to leave with a lifelong passion for learning.",
      "Our curriculum is more than a set of lessons. It is designed to offer experiences that ignite curiosity, nurture critical thinking and foster creativity.",
    ],
  },
  {
    word: "Exhibit",
    img: symbols,
    alt: "A student with a microphone presenting a model of national symbols",
    text: [
      "In our classrooms, students aren’t passive recipients of information. They take an active part in their own learning, in a place where questions are encouraged and where they can experiment and discover.",
      "We give our students a profound appreciation for their origins and cultural legacy, along with the aspiration to excel. Committed mentors guide them to think analytically and realise their potential.",
    ],
  },
  {
    word: "Excel",
    img: trophy,
    alt: "A student holding up a trophy and a medal",
    text: [
      "Our mission is to cultivate leaders of integrity, empathy and strong teamwork. Collaborative projects and a wide range of activities build a sportsmanship that lasts beyond the classroom.",
      "This is a community where individuality is respected and excellence is the standard. We help students embrace their own talents and pursue their passions with determination.",
    ],
  },
];

const WhyUs = () => (
  <Page
    title="Why families choose us"
    lede="Our motto is three words long. This is what each of them means in practice."
    photo={assembly}
    photoAlt="The whole school lined up at morning assembly"
    sky="dawn"
  >
    {CHAPTERS.map((chapter) => (
      <section key={chapter.word} className="band why">
        <div className="site-wrap why__grid">
          <h2>{chapter.word}</h2>
          <img src={chapter.img} alt={chapter.alt} loading="lazy" />
          <div className="prose">
            {chapter.text.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>
    ))}
    <section className="band" data-tint="gold">
      <div className="site-wrap prose">
        <p className="pull">Come and see for yourself. Your path to greatness begins here.</p>
        <p>
          <Link to="/about/admissions" className="site-btn">
            How admission works
          </Link>
        </p>
      </div>
    </section>
  </Page>
);

export default WhyUs;

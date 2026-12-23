import "./SportsGames.scss";
import Page from "../../../components/site/Page";
import PhotoWall from "../../../components/site/PhotoWall";
import Points from "../../../components/site/Points";
import { SPORTS_WINS } from "../../../content/achievements";
import badminton from "../../../assets/home/badminton.webp";
import basketball from "../../../assets/home/basketball.webp";
import lifting from "../../../assets/home/lifting.webp";
import sprint from "../../../assets/home/sprint.webp";

const PHOTOS = [
  { src: lifting, alt: "A student weightlifting in the gym" },
  { src: basketball, alt: "A basketball tip-off" },
  { src: badminton, alt: "A student about to serve in badminton" },
];

const SPORTS = [
  {
    title: "Basketball",
    text: "Coaches prepare students for high-level competitions, and we have won many trophies. The aim now is state and national tournaments.",
  },
  {
    title: "Volleyball",
    text: "Students learn to work as a team, manage stress and sharpen hand-eye coordination.",
  },
  {
    title: "Badminton",
    text: "A game of ethics and true sportsmanship, played with dedication and respect.",
  },
  {
    title: "Handball",
    text: "Two teams of seven, a ball and a goal. Players build quick reflexes and quicker decisions.",
  },
  {
    title: "Cricket",
    text: "The country’s first love. Students learn teamwork and aim, and how to be resilient and consistent.",
  },
  {
    title: "Kho-kho",
    text: "A traditional Indian sport that strengthens stamina, focus and team skills.",
  },
  {
    title: "Kabaddi",
    text: "Strategy and strength. Coaches teach students to play hard and stay safe.",
  },
  {
    title: "Judo",
    text: "A modern Japanese martial art, taught with safety equipment, discipline and a strict workout schedule.",
  },
  {
    title: "Table tennis",
    text: "Fast rallies in the school’s Games Zone, with a skilled professional coach.",
  },
];

const SportsGames = () => (
  <Page
    title="Sports and games"
    lede="“Sports do not build character. They reveal it.” Nine games, professional coaches, and a training ground outside the classroom door."
    photo={basketball}
    photoAlt="A basketball tip-off"
    sky="gold"
  >
    <section className="band">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">Games we play</h2>
          <p className="site-lede">
            Being active in mind and body helps a child achieve, and the training starts at school.
          </p>
        </div>
        <Points items={SPORTS} columns={3} />
      </div>
    </section>

    <section className="athletics">
      <img src={sprint} alt="Boys sprinting across the school lawn" loading="lazy" />
      <div className="site-wrap">
        <h2 className="site-h2">Athletics, for everyone</h2>
        <p className="site-lede">
          Students of every class take part in our athletic events, from running to jumping, and wait
          for them all year.
        </p>
      </div>
    </section>

    <section className="band">
      <div className="site-wrap">
        <PhotoWall photos={PHOTOS} columns={3} template="568fr 384fr 488fr" whole />
      </div>
    </section>

    <section className="band" data-tint="gold">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">“Never give up” is their motto</h2>
          <p className="site-lede">
            Our teams take part in intra-school and inter-school competitions, and players are proud
            to wear the school’s colours.
          </p>
        </div>
        <PhotoWall photos={SPORTS_WINS} columns={3} whole />
      </div>
    </section>
  </Page>
);

export default SportsGames;

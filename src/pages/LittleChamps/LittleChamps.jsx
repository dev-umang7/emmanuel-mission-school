import { HashLink } from "react-router-hash-link";
import "./LittleChamps.scss";
import { CALENDAR, fetchCalendar } from "../../api/content";
import Page from "../../components/site/Page";
import Split from "../../components/site/Split";
import VideoCard from "../../components/site/VideoCard";
import useRemote from "../../components/site/useRemote";
import circle from "../../assets/home/circle.webp";
import slide from "../../assets/home/slide.webp";
import building from "../../assets/site/champs-building.webp";
import pair from "../../assets/site/champs-pair.webp";
import trikes from "../../assets/site/champs-trikes.webp";
import garden from "../../assets/site/kid-garden.webp";
import reading from "../../assets/site/kid-reading.webp";
import telescope from "../../assets/site/kid-telescope.webp";
import board from "../../assets/site/kids-board.webp";

const BELIEFS = [
  "is unique, and deserves to learn in their own way",
  "has infinite potential waiting to be unlocked",
  "is curious, and eager to explore the world",
  "learns by watching, and by doing",
  "takes in knowledge differently, and we support how they do it",
];

const loadCalendar = () => fetchCalendar(CALENDAR.littleChamps);

const LittleChamps = () => {
  const calendar = useRemote(loadCalendar, []);

  return (
    <Page
      title="Little Champs"
      lede="Our nursery and kindergarten: a home away from home, where children learn by playing."
      photo={slide}
      photoAlt="Four Little Champs children at the top of a slide"
      sky="gold"
      actions={
        <HashLink to="/about/admissions#enquire" className="site-btn">
          Ask about a place
        </HashLink>
      }
    >
      <div className="lc">
        <section className="band">
          <div className="site-wrap lc-intro">
            <img src={board} alt="" width="1100" height="740" loading="lazy" />
            <p className="pull">
              Music, art, drama, dance and field trips, in a nurturing and secure place where
              children thrive.
            </p>
            <p className="site-lede">
              Here, too, the motto is Explore, Exhibit, Excel. Indoor and outdoor activities
              stimulate young minds and encourage a sense of adventure.
            </p>
          </div>
        </section>

        <section className="band" data-tint="gold">
          <div className="site-wrap">
            <Split img={pair} alt="Two Little Champs children smiling in class" shape="tall">
              <h2 className="site-h2">What a school year looks like</h2>
              <p>
                Our programme is planned in small, carefully chosen steps that suit young children,
                so every child feels valued and capable.
              </p>
              <p>
                There are three assessments a year. Before each one, teachers revise every subject
                with the children so they feel ready and confident, and there are short holiday
                assignments in the longer breaks.
              </p>
              <p>Lively discussions, games and quizzes keep everyone excited to learn.</p>
            </Split>
          </div>
        </section>

        <section className="lc-circle">
          <img
            src={circle}
            alt="Little Champs children sitting on small chairs in a wide circle"
            width="1444"
            height="819"
            loading="lazy"
          />
        </section>

        <section className="band">
          <div className="site-wrap">
            <Split img={garden} alt="" cutout flip>
              <h2 className="site-h2">Out of the classroom</h2>
              <p>
                Dancing, music, art and sports let children find what they are good at and make new
                friends.
              </p>
              <p>
                We celebrate together as well: Gandhi Jayanti, Independence Day, Diwali, Christmas
                and more. Children learn about each other’s traditions, and grow in confidence,
                empathy and respect.
              </p>
            </Split>
          </div>
        </section>

        <section className="lc-beliefs">
          <div className="site-wrap">
            <h2>Every child</h2>
            <ul>
              {BELIEFS.map((belief) => (
                <li key={belief}>{belief}</li>
              ))}
            </ul>
            <img src={reading} alt="" loading="lazy" />
          </div>
        </section>

        <section className="band">
          <div className="site-wrap">
            <Split img={trikes} alt="Children on tricycles in the Little Champs playground" shape="tall">
              <h2 className="site-h2">Smart classrooms, simply used</h2>
              <p>
                We mix traditional teaching with smart learning. Computers, smart boards and
                colourful visuals hold children’s attention and make lessons easier to understand.
              </p>
              <div className="lc-video">
                <VideoCard id="CdwfdhB-caY" title="Glimpses of Little Champs" />
              </div>
            </Split>
          </div>
        </section>

        <section className="lc-building">
          <img src={building} alt="The Little Champs building" loading="lazy" />
        </section>

        <section className="band" data-tint="gold">
          <div className="site-wrap">
            <Split img={telescope} alt="" cutout>
              <h2 className="site-h2">What’s on this month</h2>
              {calendar.length > 0 ? (
                calendar.map((src) => (
                  <img key={src} src={src} alt="Little Champs monthly calendar" loading="lazy" />
                ))
              ) : (
                <p>
                  The Little Champs monthly calendar isn’t online at the moment. The school office
                  can tell you about upcoming events and holidays.
                </p>
              )}
              <a href="tel:+918003099938" className="site-link">
                Call 80030 99938
              </a>
            </Split>
          </div>
        </section>
      </div>
    </Page>
  );
};

export default LittleChamps;

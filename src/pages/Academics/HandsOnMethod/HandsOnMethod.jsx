import Page from "../../../components/site/Page";
import Points from "../../../components/site/Points";
import Split from "../../../components/site/Split";
import books from "../../../assets/home/books.webp";
import lab from "../../../assets/home/lab.webp";
import recital from "../../../assets/home/recital.webp";
import stargazing from "../../../assets/home/stargazing.webp";
import chemistry from "../../../assets/site/chemistry.webp";
import PhotoWall from "../../../components/site/PhotoWall";

const PHOTOS = [
  { src: recital, alt: "A student at the English poem recitation" },
  { src: books, alt: "A student taking notes at a book display" },
  { src: stargazing, alt: "Two students beside a star gazing poster at night" },
];

const ADVANTAGES = [
  { title: "More engaging", text: "Learning by touch and movement holds a child’s attention." },
  { title: "Better remembered", text: "What students do for themselves, they retain." },
  {
    title: "More practical",
    text: "It builds practical knowledge, problem-solving and critical thinking.",
  },
  { title: "More independent", text: "Learners become more creative and self-dependent." },
  { title: "More original", text: "It develops divergent thinking: many answers, not one." },
];

const HandsOnMethod = () => (
  <Page
    title="Hands-on method"
    lede="Gandhi Ji spoke of educating the head, the hand and the heart. We take the hand seriously: students learn by doing."
    photo={lab}
    photoAlt="Students gathered around a teacher and a microscope"
  >
    <section className="band">
      <div className="site-wrap">
        <Split img={chemistry} alt="A student in a lab coat studying a flask">
          <h2 className="site-h2">For, by and to the students</h2>
          <p>
            Education usually rests on three pillars: students, teachers and curriculum. The
            hands-on method puts the child at the centre of all three. The teacher and the curriculum
            play supporting roles.
          </p>
          <p>
            Students take information in best through touch, movement and motion, so they learn more
            easily by doing, exploring and discovering things for themselves. Current educational
            practice asks schools to develop the whole learner through experience, and we already do.
          </p>
        </Split>
      </div>
    </section>

    <section className="band" data-tint="sky">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">What that looks like</h2>
          <p className="site-lede">
            Technology in lessons, project work, field trips, experiments and science exhibitions.
            Each one gives a child the chance to think critically and discover new ideas.
          </p>
        </div>
        <PhotoWall photos={PHOTOS} columns={3} whole />
      </div>
    </section>

    <section className="band">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">Why it works</h2>
        </div>
        <Points items={ADVANTAGES} columns={3} />
        <p className="band__foot">
          Our aim is to motivate children from within, so that they can apply what they know at every
          step of their lives.
        </p>
      </div>
    </section>
  </Page>
);

export default HandsOnMethod;

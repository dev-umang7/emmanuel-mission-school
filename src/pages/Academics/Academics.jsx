import { Link } from "react-router-dom";
import Page from "../../components/site/Page";
import Points from "../../components/site/Points";
import Split from "../../components/site/Split";
import recital from "../../assets/home/recital.webp";
import study from "../../assets/home/study.webp";
import coordinators from "../../assets/site/coordinators.webp";
import olympiads from "../../assets/site/olympiads.webp";
import smartClass from "../../assets/site/smart-class.webp";
import teacher from "../../assets/site/teacher.webp";

const ACTIVITIES = [
  {
    title: "Book clubs",
    text: "Discussions and literary analysis that foster a love of reading and critical thinking.",
  },
  {
    title: "School magazine",
    text: "A place for students to publish their articles, stories and artwork.",
  },
  {
    title: "Poetry recitation",
    text: "Students express themselves through poetry, and build communication and presentation skills.",
  },
  {
    title: "Story writing",
    text: "Creative writing workshops and competitions that nurture imagination.",
  },
  {
    title: "Debate",
    text: "Structured debates on current issues, for research, argument and public speaking.",
  },
  {
    title: "Sports",
    text: "Projects that bring academic ideas and physical activity together.",
  },
  {
    title: "Exhibitions",
    text: "Students show their research, artwork and scientific experiments.",
  },
];

const EXAMS = [
  {
    title: "Digital exams",
    text: "Exams conducted in a digital format are convenient and flexible for students, and keep their academic integrity.",
  },
  {
    title: "Objective papers",
    text: "Objective questions test how well students understand and apply key concepts in every subject.",
  },
  {
    title: "Feedback straight away",
    text: "Students see quickly how they did, so they can find what to improve and act on it.",
  },
];

const Academics = () => (
  <Page
    title="Academics"
    lede="A CBSE curriculum, taught by people who care whether it is understood, and surrounded by plenty that isn’t on the syllabus."
    photo={study}
    photoAlt="Girls writing at their desks"
  >
    <section className="band">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">Beyond the timetable</h2>
          <p className="site-lede">
            Co-curricular activities complement what happens in class, and give students other ways
            to explore ideas and grow.
          </p>
        </div>
        <Points items={ACTIVITIES} columns={3} />
      </div>
    </section>

    <section className="band" data-tint="sky">
      <div className="site-wrap">
        <Split img={teacher} alt="A teacher facing a full classroom" shape="tall">
          <h2 className="site-h2">A syllabus that keeps up</h2>
          <p>
            We keep updating our curriculum as education changes. By simplifying content and
            focusing on key competencies, we give students the skills to handle uncertainty and be
            ready for the future.
          </p>
          <ul>
            <li>
              <strong>Streamlined content.</strong> A 30% reduction that leaves room for depth.
            </li>
            <li>
              <strong>New ways to evaluate.</strong> Digital platforms and tools that also work
              remotely.
            </li>
            <li>
              <strong>PDF notes.</strong> Study material that students can open from anywhere.
            </li>
          </ul>
        </Split>
        <Split img={smartClass} alt="Young students watching a lesson on a smart board" flip>
          <h2 className="site-h2">Teaching that takes part</h2>
          <p>
            Four ideas run through how we teach: attention to each student, innovation, learning by
            doing, and sport.
          </p>
          <Link to="/academics/individual-attention" className="site-link">
            Start with individual attention
          </Link>
        </Split>
      </div>
    </section>

    <section className="band">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">Exams and evaluation</h2>
          <p className="site-lede">
            Evaluation should tell a student something useful. Ours is built around three things.
          </p>
        </div>
        <Points items={EXAMS} columns={3} />
        <p className="band__foot">
          <Link to="/result" className="site-link">
            See our board results
          </Link>
        </p>
      </div>
    </section>

    <section className="band" data-tint="gold">
      <div className="site-wrap">
        <Split img={olympiads} alt="Winners of various Olympiads" shape="poster">
          <h2 className="site-h2">Awards for excellence</h2>
          <p>
            Every year we hold an awards ceremony to honour students who have shown exemplary
            performance and dedication.
          </p>
          <ul>
            <li>100% attendance</li>
            <li>Top academic performers</li>
            <li>Exemplary participation in competitions</li>
          </ul>
          <Link to="/about/achievements" className="site-link">
            See what students have won
          </Link>
        </Split>
      </div>
    </section>

    <section className="band">
      <div className="site-wrap">
        <Split img={coordinators} alt="The school’s four coordinators at a table" flip>
          <h2 className="site-h2">Subject heads</h2>
          <p>Our subject heads and heads of department look after the quality of what we teach.</p>
          <ul>
            <li>
              <strong>Curriculum.</strong> They oversee how programmes are developed and taught, in
              line with the Board’s standards.
            </li>
            <li>
              <strong>Quality.</strong> They monitor teaching materials, assessments and resources.
            </li>
            <li>
              <strong>Teaching.</strong> They evaluate and support teachers with constructive
              feedback.
            </li>
          </ul>
          <Link to="/about/our-team" className="site-link">
            Meet our teachers
          </Link>
        </Split>
        <Split img={recital} alt="A student reciting an English poem" shape="tall">
          <p className="pull">
            We want students to leave with knowledge, and with the confidence to stand up and use
            it.
          </p>
        </Split>
      </div>
    </section>
  </Page>
);

export default Academics;

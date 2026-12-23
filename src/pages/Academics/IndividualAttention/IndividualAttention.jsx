import Page from "../../../components/site/Page";
import PhotoWall from "../../../components/site/PhotoWall";
import Split from "../../../components/site/Split";
import cadets from "../../../assets/home/cadets.webp";
import writing from "../../../assets/home/class.webp";
import computers from "../../../assets/site/computers.webp";
import dancer from "../../../assets/site/dancer.webp";
import straw from "../../../assets/site/straw.webp";
import symbols from "../../../assets/site/symbols.webp";
import yoga from "../../../assets/site/yoga.webp";

const PHOTOS = [
  { src: symbols, alt: "A student presenting a model of national symbols" },
  { src: yoga, alt: "Students doing yoga on the school lawn" },
  { src: cadets, alt: "NCC cadets standing in a line" },
];

const IndividualAttention = () => (
  <Page
    title="Individual attention"
    lede="Two teachers in a class, watching how each child responds, and teaching accordingly."
    photo={writing}
    photoAlt="A student writing at a desk in a full classroom"
  >
    <section className="band">
      <div className="site-wrap">
        <Split img={computers} alt="A teacher helping students in the computer lab">
          <h2 className="site-h2">Five brothers, five talents</h2>
          <p>
            Think of the Pandavas. All five were supreme masters of warfare, and each in a different
            weapon. Their guru, Dronacharya, could have trained them all in one art. Instead he saw
            the potential in each of them and taught them accordingly.
          </p>
          <p>
            Attention that detailed has always been rare in education. At Emmanuel we try to recreate
            it.
          </p>
        </Split>
      </div>
    </section>

    <section className="band" data-tint="sky">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">Plenty of chances to shine</h2>
          <p className="site-lede">
            Sports, NCC, dramatics, music and talent hunts all give a child somewhere to begin. We
            watch for the talent that shows itself, then guide it, protect it from distraction, and
            see it grow into devotion and skill.
          </p>
        </div>
        <PhotoWall photos={PHOTOS} columns={3} whole />
      </div>
    </section>

    <section className="band">
      <div className="site-wrap">
        <Split img={straw} alt="A student making art with a straw and paint" flip>
          <h2 className="site-h2">In the classroom too</h2>
          <p>
            We introduce a topic and then observe how the children react. With two teachers in a
            class, we can read each child’s body language and pace, and respond to it.
          </p>
          <p>
            Even Einstein wasn’t interested in every subject at school. He left to follow the one
            that drove him.
          </p>
        </Split>
        <Split img={dancer} alt="A student on stage in a golden winged costume" shape="tall">
          <h2 className="site-h2">Where it leads</h2>
          <p>
            Emmanuel today is like an oak tree with many branches, and our school in Talwandi has a
            rich legacy. Our former students are doing wonderfully well in many spheres of life,
            Major Vibhor Joshi and Shellef George among them.
          </p>
          <p>
            Every child has the potential to reach the sky. What they need is the right school,
            experienced teachers and the protection of discipline, to grow in humanity, goodness and
            humility.
          </p>
        </Split>
      </div>
    </section>
  </Page>
);

export default IndividualAttention;

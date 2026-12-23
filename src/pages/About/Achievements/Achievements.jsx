import { Link } from "react-router-dom";
import Page from "../../../components/site/Page";
import PhotoWall from "../../../components/site/PhotoWall";
import Split from "../../../components/site/Split";
import { OLYMPIADS, SPORTS_WINS, TOPPERS } from "../../../content/achievements";
import lifting from "../../../assets/home/lifting.webp";

const Achievements = () => (
  <Page
    title="Achievements"
    lede="In the board exams, in Olympiads and on the field, our students keep giving us reasons to put up posters."
    photo={lifting}
    photoAlt="A student weightlifting in the gym"
    sky="gold"
  >
    <section className="band">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">School toppers</h2>
          <p className="site-lede">
            In 2023-24 our highest score was 98% in Class XII and 95.6% in Class X. Open a poster to
            read it in full, or see the{" "}
            <Link to="/result" className="site-link">
              board results by year
            </Link>
          </p>
        </div>
        <PhotoWall photos={TOPPERS} columns={3} whole />
      </div>
    </section>

    <section className="band" data-tint="sky">
      <div className="site-wrap">
        <Split img={OLYMPIADS.src} alt={OLYMPIADS.alt} shape="poster" flip>
          <h2 className="site-h2">Olympiad winners</h2>
          <p>
            Students compete in Olympiads across subjects, and come home with medals and
            certificates.
          </p>
          <p>
            We also honour students at an annual awards ceremony for 100% attendance, top academic
            performance, and exemplary participation in competitions.
          </p>
          <Link to="/academics" className="site-link">
            More about academics
          </Link>
        </Split>
      </div>
    </section>

    <section className="band">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">Won on the field</h2>
          <p className="site-lede">
            Six golds and a silver in weightlifting, and first place in table tennis for both the
            boys and the girls, all at the 67th district level tournament.
          </p>
        </div>
        <PhotoWall photos={SPORTS_WINS} columns={3} whole />
      </div>
    </section>
  </Page>
);

export default Achievements;

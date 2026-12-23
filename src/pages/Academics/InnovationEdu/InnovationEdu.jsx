import Page from "../../../components/site/Page";
import Split from "../../../components/site/Split";
import VideoCard from "../../../components/site/VideoCard";
import art from "../../../assets/home/art.webp";
import online from "../../../assets/site/online.webp";
import smartClass from "../../../assets/site/smart-class.webp";

const InnovationEdu = () => (
  <Page
    title="Innovation in education"
    lede="“Innovation is piercing the mundane to find the marvellous.”"
    photo={art}
    photoAlt="A student colouring a bright chart by hand"
    end={
      <section className="band" data-tint="night">
        <div className="site-wrap">
          <div className="split">
            <VideoCard id="SBC5vHN_-uc" title="Emmanuel Mission School tour, 2020-21" />
            <div className="split__text">
              <p className="pull">
                “Education is not the filling of a pail, but the lighting of a fire.”
              </p>
              <p>
                The line is often credited to William Butler Yeats. It is why we keep remodelling how
                we teach.
              </p>
            </div>
          </div>
        </div>
      </section>
    }
  >
    <section className="band">
      <div className="site-wrap prose">
        <h2>Innovation and learning go together</h2>
        <p>
          The dictionary calls innovation the introduction of new things, ideas or ways of doing
          something. That is a broad idea, and even great innovators have not always known where
          theirs came from. What is well established is that innovation is driven by learning.
        </p>
        <p>
          Albert Einstein put it this way: “The true sign of intelligence is not knowledge, but
          imagination.” Films like <i>Taare Zameen Par</i>, <i>Super 30</i> and <i>Hichki</i> were
          loved because they show what a teacher with a new approach can do.
        </p>
      </div>
    </section>

    <section className="band" data-tint="sky">
      <div className="site-wrap">
        <Split img={smartClass} alt="Young students watching a lesson on a smart board" flip>
          <h2 className="site-h2">New methods, chosen by age</h2>
          <p>
            With our youngest, teachers use flash cards and other ways to visualise an idea. With
            older students they use smart boards to make lessons vivid.
          </p>
          <p>
            Some teachers trust traditional methods and some take the modern route. We believe good
            teaching strikes a balance between the two, and keeps students engaged.
          </p>
        </Split>
        <Split img={online} alt="A classroom set up to teach online, with a camera and a tablet">
          <h2 className="site-h2">When lessons moved online</h2>
          <p>
            During the Covid-19 pandemic our teachers moved to online platforms so that learning did
            not suffer, holding classes, meetings and webinars by video.
          </p>
          <p>
            They found creative ways to keep students motivated and interested through long lessons,
            supported by the school’s digital infrastructure.
          </p>
        </Split>
      </div>
    </section>

  </Page>
);

export default InnovationEdu;

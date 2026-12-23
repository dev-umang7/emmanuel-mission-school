import "./VideoGallery.scss";
import Page from "../../components/site/Page";
import VideoCard from "../../components/site/VideoCard";
import { SOCIAL } from "../../components/site/siteLinks";

const VIDEOS = [
  { id: "SBC5vHN_-uc", title: "School tour, 2020-21" },
  { id: "kJ9a-9YEyT0", title: "Emmanuel Mission School, 2019-20" },
  { id: "CdwfdhB-caY", title: "Glimpses of Little Champs" },
];

const youtube = SOCIAL.find((item) => item.icon === "youtube");

const VideoGallery = () => (
  <Page
    title="Video gallery"
    lede="See the school in motion, from the campus to the classrooms of Little Champs."
    sky="dusk"
  >
    <section className="band">
      <div className="site-wrap">
        <div className="videos">
          {VIDEOS.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
        <p className="band__foot">
          <a href={youtube.url} target="_blank" rel="noreferrer" className="site-link">
            More on our YouTube channel
          </a>
        </p>
      </div>
    </section>
  </Page>
);

export default VideoGallery;

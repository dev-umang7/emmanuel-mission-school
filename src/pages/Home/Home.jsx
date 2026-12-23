import "./Home.scss";
import SiteShell from "../../components/site/SiteShell";
import Enquire from "../../components/site/Enquire";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Pillars from "./sections/Pillars";
import Campus from "./sections/Campus";
import LittleChamps from "./sections/LittleChamps";
import Spotlight from "./sections/Spotlight";
import News from "./sections/News";

// The page runs from sunrise to night: each section carries its own stretch of
// sky, from the dawn in Hero to the stars behind Enquire and the footer.
const Home = () => (
  <SiteShell overHero>
    <Hero />
    <About />
    <Pillars />
    <Campus />
    <LittleChamps />
    <Spotlight />
    <News />
    <Enquire />
  </SiteShell>
);

export default Home;

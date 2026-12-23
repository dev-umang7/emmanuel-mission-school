import campus from "../../../assets/home/campus.webp";
import { fetchTicker } from "../../../api/content";
import useRemote from "../../../components/site/useRemote";

const Hero = () => {
  const ticker = useRemote(fetchTicker, "");

  return (
    <section className="hero">
      <div className="hero__sky">
        <span className="hero__sun" aria-hidden="true" />
        <h1 className="hero__words">
          <span className="site-sr">Emmanuel Mission School, Kota. </span>
          <span className="hero__word">Explore </span>
          <span className="hero__word">Exhibit </span>
          <span className="hero__word">Excel</span>
        </h1>
        <img
          className="hero__campus"
          src={campus}
          alt="The Emmanuel Mission School building and lawn in Talwandi, Kota"
          width="1449"
          height="378"
        />
      </div>

      <div className="hero__lawn">
        <div className="site-wrap hero__intro">
          <p className="site-lede">
            A CBSE school in Talwandi, Kota, where every child gets individual attention, room to
            try things, and people who notice when they do well.
          </p>
          <div className="hero__actions">
            <a href="#enquire" className="site-btn">
              Enquire about admission
            </a>
            <a href="#campus" className="site-btn site-btn--ghost">
              Look around the campus
            </a>
          </div>
        </div>
      </div>

      {ticker && (
        <div className="hero__ticker">
          <div>
            <p>{ticker}</p>
            <p aria-hidden="true">{ticker}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;

import { Link } from "react-router-dom";
import circle from "../../../assets/home/circle.webp";

const LittleChamps = () => (
  <section className="champs">
    <img
      src={circle}
      alt="Little Champs children sitting on small chairs in a wide circle"
      width="1444"
      height="819"
      loading="lazy"
    />
    <div className="champs__text">
      <h2 className="site-h2">Little Champs</h2>
      <p>There’s a place in the circle for your youngest. This is our kindergarten.</p>
      <Link to="/little-champs" className="site-btn">
        Meet Little Champs
      </Link>
    </div>
  </section>
);

export default LittleChamps;

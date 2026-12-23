import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import "../../theme/site.scss";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

const SiteShell = ({ title, overHero = false, children }) => {
  const { pathname, hash } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    document.title = title
      ? `${title} | Emmanuel Mission School`
      : "Emmanuel Mission School, Talwandi, Kota";
  }, [title]);

  // A link followed from deep in a page should open the next one at the top.
  // Back and forward (POP) keep the browser's own scroll restoration.
  useEffect(() => {
    if (navigation !== "POP" && !hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, navigation]);

  return (
    <div className="site">
      <a href="#main" className="site-skip">
        Skip to content
      </a>
      <SiteHeader overHero={overHero} />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
};

export default SiteShell;

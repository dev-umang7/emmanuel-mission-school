import { Link, useLocation } from "react-router-dom";
import "./Page.scss";
import campus from "../../assets/home/campus.webp";
import SiteShell from "./SiteShell";
import { SITE_LINKS } from "./siteLinks";

// Template for every page except Home. `sky` picks the time of day behind the
// title: dawn, day, gold or dusk. Without a photo, the campus stands on the
// horizon instead. `end` holds a dark section that runs on into the footer.
const Page = ({ title, lede, photo, photoAlt = "", sky = "day", actions, end, children }) => {
  const { pathname } = useLocation();
  const group = SITE_LINKS.find((item) => item.children?.some((child) => child.url === pathname));

  return (
    <SiteShell title={title}>
      <header className="page-hero" data-sky={sky} data-photo={Boolean(photo) || undefined}>
        <div className="site-wrap page-hero__text">
          <h1>{title}</h1>
          {lede && <p className="site-lede">{lede}</p>}
          {actions && <div className="page-hero__actions">{actions}</div>}
        </div>
        {photo ? (
          <img className="page-hero__photo" src={photo} alt={photoAlt} />
        ) : (
          <img className="page-hero__campus" src={campus} alt="" width="1449" height="378" />
        )}
      </header>

      {children}

      {group && (
        <nav className="page-more" aria-label={group.more}>
          <div className="site-wrap">
            <h2>{group.more}</h2>
            <ul>
              {group.children
                .filter((child) => child.url !== pathname)
                .map((child) => (
                  <li key={child.url}>
                    <Link to={child.url}>{child.title}</Link>
                  </li>
                ))}
            </ul>
          </div>
        </nav>
      )}

      {end}
    </SiteShell>
  );
};

export default Page;

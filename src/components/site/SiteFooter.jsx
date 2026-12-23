import { Link } from "react-router-dom";
import "./SiteFooter.scss";
import campus from "../../assets/home/campus.webp";
import crest from "../../assets/home/crest.webp";
import Icon from "./Icon";
import { CONTACT, SOCIAL } from "./siteLinks";

const FOOTER_LINKS = [
  { title: "Admissions", url: "/about/admissions" },
  { title: "Board results", url: "/result" },
  { title: "Transfer certificates", url: "/tc" },
  { title: "Public disclosure", url: "/mdp" },
  { title: "E-Calendar", url: "/e-calender" },
  { title: "Achievements", url: "/about/achievements" },
];

const SiteFooter = () => (
  <footer className="site-footer">
    <p className="site-footer__motto">Go forth to serve</p>
    <div className="site-footer__campus" aria-hidden="true">
      <img src={campus} alt="" width="1449" height="378" loading="lazy" />
      <span style={{ maskImage: `url(${campus})`, WebkitMaskImage: `url(${campus})` }} />
    </div>

    <div className="site-footer__ground">
      <div className="site-wrap site-footer__grid">
        <div className="site-footer__school">
          <img src={crest} alt="" width="240" height="240" loading="lazy" />
          <p>
            <strong>Emmanuel Mission School</strong>
            <a href={CONTACT.map} target="_blank" rel="noreferrer">
              {CONTACT.address}
            </a>
          </p>
        </div>

        <ul className="site-footer__contact">
          {CONTACT.phones.map((phone) => (
            <li key={phone.href}>
              <a href={phone.href}>{phone.label}</a>
            </li>
          ))}
          <li>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </li>
        </ul>

        <ul className="site-footer__links">
          {FOOTER_LINKS.map((link) => (
            <li key={link.url}>
              <Link to={link.url}>{link.title}</Link>
            </li>
          ))}
        </ul>

        <ul className="site-footer__social">
          {SOCIAL.map((item) => (
            <li key={item.name}>
              <a href={item.url} target="_blank" rel="noreferrer">
                <Icon name={item.icon} />
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="site-wrap site-footer__legal">
        Copyright {new Date().getFullYear()} Emmanuel Mission School, Talwandi, Kota
      </p>
    </div>
  </footer>
);

export default SiteFooter;

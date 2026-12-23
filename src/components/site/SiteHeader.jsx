import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import "./SiteHeader.scss";
import logo from "../../assets/home/logo.webp";
import Icon from "./Icon";
import { CONTACT, SITE_LINKS } from "./siteLinks";

const Dropdown = ({ item, open, setOpen }) => {
  const id = `nav-${item.title.toLowerCase()}`;

  return (
    <li
      className="site-nav__item"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.title)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(null);
        e.currentTarget.querySelector("button").focus();
      }}
    >
      <button
        type="button"
        className="site-nav__link"
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          // A mouse has already opened the panel by hovering, so a click there
          // must not close it again.
          const hovering = e.nativeEvent.pointerType === "mouse";
          setOpen(open && !hovering ? null : item.title);
        }}
      >
        {item.title}
        <Icon name="down" size={16} />
      </button>
      <ul id={id} className="site-nav__panel" data-open={open || undefined}>
        {item.children.map((child) => (
          <li key={child.url}>
            <Link to={child.url} onClick={() => setOpen(null)}>
              {child.title}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
};

const SiteHeader = ({ overHero }) => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [night, setNight] = useState(false);
  const [open, setOpen] = useState(null);
  const orbRef = useRef(null);
  const menuRef = useRef(null);

  // The sun crosses the header as the page is read, and sets as the moon.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      const orb = orbRef.current;
      const x = progress * (orb.parentElement.clientWidth - orb.offsetWidth);
      orb.style.transform = `translateX(${x}px)`;
      setScrolled(window.scrollY > 24);
      setNight(progress > 0.7);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const closeMenu = () => menuRef.current.close();

  return (
    <header className="site-header" data-solid={scrolled || !overHero || undefined}>
      <div className="site-header__bar">
        <Link to="/" className="site-header__logo">
          <img src={logo} alt="Emmanuel Mission School, home" width="742" height="222" />
        </Link>

        <nav className="site-nav" aria-label="Main">
          <ul>
            {SITE_LINKS.map((item) =>
              item.children ? (
                <Dropdown
                  key={item.title}
                  item={item}
                  open={open === item.title}
                  setOpen={setOpen}
                />
              ) : (
                <li key={item.title} className="site-nav__item">
                  <NavLink to={item.url} className="site-nav__link">
                    {item.title}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </nav>

        <HashLink
          to={pathname === "/" ? "/#enquire" : "/about/admissions#enquire"}
          className="site-btn site-header__cta"
        >
          Enquire
        </HashLink>
        <button
          type="button"
          className="site-header__menu"
          aria-label="Open menu"
          onClick={() => menuRef.current.showModal()}
        >
          <Icon name="menu" />
        </button>
      </div>

      <div className="site-header__track" aria-hidden="true">
        <span ref={orbRef} className="site-header__orb" data-night={night || undefined} />
      </div>

      <dialog
        ref={menuRef}
        className="site-menu"
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && closeMenu()}
      >
        <div className="site-menu__inner">
          <button
            type="button"
            className="site-header__menu"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <Icon name="close" />
          </button>
          <ul>
            {SITE_LINKS.map((item) => (
              <li key={item.title}>
                {item.children ? (
                  <details name="site-menu">
                    <summary>
                      {item.title}
                      <Icon name="down" size={20} />
                    </summary>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.url}>
                          <Link to={child.url} onClick={closeMenu}>
                            {child.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link to={item.url} onClick={closeMenu}>
                    {item.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <a href={CONTACT.phones[0].href} className="site-btn">
            Call {CONTACT.phones[0].label}
          </a>
        </div>
      </dialog>
    </header>
  );
};

export default SiteHeader;

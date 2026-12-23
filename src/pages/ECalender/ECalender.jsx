import "./ECalender.scss";
import { CALENDAR, fetchCalendar } from "../../api/content";
import Page from "../../components/site/Page";
import useRemote from "../../components/site/useRemote";
import { CONTACT } from "../../components/site/siteLinks";
import { CALENDAR_PDF } from "../../content/documents";

const loadCalendar = () => fetchCalendar(CALENDAR.school);

const ECalender = () => {
  const pages = useRemote(loadCalendar, []);

  return (
    <Page
      title="School calendar"
      lede="Holidays, exams and events through the school year."
      sky="dawn"
    >
      <section className="band">
        <div className="site-wrap">
          {pages.length > 0 ? (
            <div className="calendar">
              {pages.map((src) => (
                <a key={src} href={src} target="_blank" rel="noreferrer">
                  <img src={src} alt="School calendar. Opens full size." />
                </a>
              ))}
            </div>
          ) : (
            <div className="prose">
              <h2>This year’s calendar isn’t online yet</h2>
              <p>
                For holidays, exam dates and events, please ask the school office. They can also
                send you a copy.
              </p>
              <p>
                {CONTACT.phones.map((phone, i) => (
                  <span key={phone.href}>
                    {i > 0 && " or "}
                    <a href={phone.href}>{phone.label}</a>
                  </span>
                ))}
              </p>
              <p>
                <a href={CALENDAR_PDF} target="_blank" rel="noreferrer" className="site-link">
                  Open the 2023-24 calendar (PDF)
                </a>
              </p>
            </div>
          )}
        </div>
      </section>
    </Page>
  );
};

export default ECalender;

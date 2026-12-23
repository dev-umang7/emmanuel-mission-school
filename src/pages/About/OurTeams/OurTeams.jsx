import "./OurTeams.scss";
import Page from "../../../components/site/Page";
import Viewer from "../../../components/site/Viewer";
import useRemote from "../../../components/site/useRemote";
import { fetchGallery, GALLERY } from "../../../api/content";
import { COUNSELLOR, PRINCIPAL, STAFF } from "../../../content/staff";
import coordinators from "../../../assets/site/coordinators.webp";
import teacher from "../../../assets/site/teacher.webp";
import { useRef } from "react";

const loadStaffPhotos = () => fetchGallery(GALLERY.staff);

const total = STAFF.reduce((sum, group) => sum + group.people.length, 0);

const OurTeams = () => {
  const photos = useRemote(loadStaffPhotos, []);
  const viewerRef = useRef(null);

  return (
    <Page
      title="Our team"
      lede={`${total} teachers, led by Principal ${PRINCIPAL}. This is the staff list for 2026-27.`}
      photo={teacher}
      photoAlt="A teacher facing a full classroom"
    >
      <section className="team-lead">
        <img
          src={coordinators}
          alt="The school’s four coordinators at a table"
          width="1133"
          height="756"
          loading="lazy"
        />
        <div>
          <h2 className="site-h2">People your child will know by name</h2>
          <p className="site-lede">
            Alongside the class and subject teachers, our coordinators keep each section of the school
            running, and our counsellor is there for students who need to talk.
          </p>
          <dl>
            <div>
              <dt>Principal</dt>
              <dd>
                {PRINCIPAL}
                <span>M.Sc, B.Ed</span>
              </dd>
            </div>
            <div>
              <dt>Counsellor</dt>
              <dd>
                {COUNSELLOR.name}
                <span>{COUNSELLOR.qualification}</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {STAFF.map((group) => (
        <section key={group.title} className="band team">
          <div className="site-wrap team__grid">
            <h2>
              {group.title}
              <span>{group.people.length}</span>
            </h2>
            <ul>
              {group.people.map((person) => (
                <li key={person.name}>
                  <strong>{person.name}</strong>
                  {person.role && <em>{person.role}</em>}
                  <span>{person.qualification}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {photos.length > 0 && (
        <section className="band site-wrap">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              className="team__photo"
              onClick={() => viewerRef.current.open(i)}
            >
              <img src={photo.src} alt="Our staff" loading="lazy" />
            </button>
          ))}
          <Viewer ref={viewerRef} photos={photos} />
        </section>
      )}
    </Page>
  );
};

export default OurTeams;

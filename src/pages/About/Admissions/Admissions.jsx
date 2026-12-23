import { HashLink } from "react-router-hash-link";
import "./Admissions.scss";
import Enquire from "../../../components/site/Enquire";
import Page from "../../../components/site/Page";
import { FEES, FEES_PDF } from "../../../content/fees";
import writing from "../../../assets/home/class.webp";

const STEPS = [
  {
    title: "Collect the form",
    text: "Application forms are available from the front desk at the school.",
  },
  {
    title: "Meet us, or take a test",
    text: "Up to H.K.G. there is no entrance test, only a conversation between the child, both parents and the Principal. From Class I there is a general test of English or Hindi comprehension, Mathematics and Sciences.",
  },
  {
    title: "Pre-enrolment interview",
    text: "Parents must be present when the child meets the Principal. The school reviews the child’s records and confirms the class.",
  },
  {
    title: "Bring the documents",
    text: "Hand in the papers listed below to complete the admission.",
  },
];

const DOCUMENTS = [
  { title: "Two passport-size photographs" },
  { title: "Birth registration certificate", note: "Pre-primary only" },
  { title: "Mark sheet of the previous class" },
  { title: "Transfer certificate", note: "Original" },
  { title: "Migration certificate", note: "Only for students from other boards" },
];

const rupees = (amount) => (amount ? `₹${amount.toLocaleString("en-IN")}` : "None");

const Admissions = () => (
  <Page
    title="Admissions and fees"
    lede="How to join, from playgroup to Class XII, what to bring, and what it costs."
    photo={writing}
    photoAlt="A student writing at a desk in a full classroom"
    sky="dawn"
    end={<Enquire />}
    actions={
      <>
        <HashLink to="#enquire" className="site-btn">
          Send an enquiry
        </HashLink>
        <HashLink to="#fees" className="site-link">
          See the fees
        </HashLink>
      </>
    }
  >
    <section className="band">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">How admission works</h2>
        </div>
        <ol className="steps">
          {STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="band" data-tint="gold" id="documents">
      <div className="site-wrap papers">
        <h2 className="site-h2">Documents to bring</h2>
        <ul>
          {DOCUMENTS.map((item) => (
            <li key={item.title}>
              {item.title}
              {item.note && <span>{item.note}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="band" id="fees">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">Fees for 2026-27</h2>
          <p className="site-lede">
            Fees are paid in four equal quarters. Registration is paid once, when a student joins.{" "}
            <a href={FEES_PDF} target="_blank" rel="noreferrer" className="site-link">
              Open the signed fee structure (PDF)
            </a>
          </p>
        </div>
        <div className="sheet" tabIndex="0" role="region" aria-label="Fees by class">
          <table>
            <thead>
              <tr>
                <th scope="col">Class</th>
                <th scope="col">Registration</th>
                <th scope="col">Each quarter</th>
                <th scope="col">Year, new student</th>
                <th scope="col">Year, existing student</th>
              </tr>
            </thead>
            <tbody>
              {FEES.map((fee) => (
                <tr key={fee.name}>
                  <th scope="row">{fee.name}</th>
                  <td>{rupees(fee.registration)}</td>
                  <td>{rupees(fee.quarter)}</td>
                  <td>{rupees(fee.joining)}</td>
                  <td>{rupees(fee.returning)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </Page>
);

export default Admissions;

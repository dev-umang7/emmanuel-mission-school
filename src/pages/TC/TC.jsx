import Page from "../../components/site/Page";
import { CONTACT } from "../../components/site/siteLinks";

const MAIL = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
  "Transfer certificate"
)}&body=${encodeURIComponent(
  "Student’s name:\nScholar number:\nLast class attended:\nYear of leaving:\nMobile number:\n"
)}`;

const TransferCertificates = () => (
  <Page
    title="Transfer certificates"
    lede="To request a transfer certificate, or to check one that the school has issued, contact the school office."
    actions={
      <>
        <a href={MAIL} className="site-btn">
          Email the office
        </a>
        <a href={CONTACT.phones[0].href} className="site-link">
          Call {CONTACT.phones[0].label}
        </a>
      </>
    }
  >
    <section className="band">
      <div className="site-wrap prose">
        <h2>What to have ready</h2>
        <ul>
          <li>The student’s full name</li>
          <li>Their scholar number</li>
          <li>The last class they attended, and the year they left</li>
          <li>A mobile number we can reach you on</li>
        </ul>
        <p>The email button opens a message with these already laid out for you to fill in.</p>
      </div>
    </section>
  </Page>
);

export default TransferCertificates;

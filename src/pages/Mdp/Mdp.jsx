import { useState } from "react";
import "./Mdp.scss";
import { fetchDocuments } from "../../api/content";
import Page from "../../components/site/Page";
import useRemote from "../../components/site/useRemote";
import { CONTACT } from "../../components/site/siteLinks";
import { DOCUMENTS } from "../../content/documents";
import { PRINCIPAL } from "../../content/staff";

const loadGroups = async () => {
  const files = await fetchDocuments();
  return files.length ? [{ title: "All documents", files }] : [];
};

const FACTS = [
  ["CBSE affiliation number", "1730065"],
  ["School code", "10472"],
  ["Principal", PRINCIPAL],
  ["Address", CONTACT.address],
];

const Mdp = () => {
  const groups = useRemote(loadGroups, DOCUMENTS);
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const shown = groups
    .map((group) => ({
      ...group,
      files: group.files.filter((file) => file.title.toLowerCase().includes(needle)),
    }))
    .filter((group) => group.files.length > 0);

  return (
    <Page
      title="Mandatory public disclosure"
      lede="Certificates, reports and other documents that CBSE asks every affiliated school to publish."
    >
      <section className="band">
        <div className="site-wrap">
          <dl className="mdp-facts">
            {FACTS.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mdp-search">
            <label htmlFor="mdp-query">Find a document</label>
            <input
              id="mdp-query"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div aria-live="polite">
            {shown.length === 0 && (
              <p className="site-lede">
                No document matches “{query}”. Try a shorter word, such as “fee” or “safety”.
              </p>
            )}
            {shown.map((group) => (
              <div key={group.title} className="mdp-group">
                <h2>{group.title}</h2>
                <ul>
                  {group.files.map((file) => (
                    <li key={file.url}>
                      <a href={file.url} target="_blank" rel="noreferrer">
                        {file.title}
                        <span>PDF</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
};

export default Mdp;

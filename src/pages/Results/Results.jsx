import { Link } from "react-router-dom";
import "./Results.scss";
import Page from "../../components/site/Page";
import PhotoWall from "../../components/site/PhotoWall";
import { TOPPERS } from "../../content/achievements";
import { RESULT_PDF } from "../../content/documents";
import { RESULTS } from "../../content/results";

const Results = () => (
  <Page
    title="Board results"
    lede="How our students did in the CBSE Class X and Class XII board examinations."
    sky="gold"
  >
    <section className="band">
      <div className="site-wrap">
        <div className="results">
          {RESULTS.map((result) => (
            <div key={result.title} className="sheet" tabIndex="0" role="region" aria-label={result.title}>
              <table>
                <caption>{result.title}</caption>
                <thead>
                  <tr>
                    <th scope="col">Year</th>
                    <th scope="col">Students</th>
                    <th scope="col">Passed</th>
                    <th scope="col">Pass rate</th>
                  </tr>
                </thead>
                <tbody>
                  {result.years.map((row) => (
                    <tr key={row.year}>
                      <th scope="row">{row.year}</th>
                      <td>{row.sat}</td>
                      <td>{row.passed}</td>
                      <td className="results__rate">{row.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        <p className="band__foot">
          <a href={RESULT_PDF} target="_blank" rel="noreferrer" className="site-link">
            Open the result sheet (PDF)
          </a>
        </p>
      </div>
    </section>

    <section className="band" data-tint="sky">
      <div className="site-wrap">
        <div className="band__head">
          <h2 className="site-h2">Toppers, 2023-24</h2>
          <Link to="/about/achievements" className="site-link">
            See all achievements
          </Link>
        </div>
        <PhotoWall photos={TOPPERS} columns={3} whole />
      </div>
    </section>

    <section className="band">
      <div className="site-wrap prose">
        <h2>Looking for your own result?</h2>
        <p>
          CBSE publishes individual marks on its official website,{" "}
          <a href="https://results.cbse.nic.in" target="_blank" rel="noreferrer">
            results.cbse.nic.in
          </a>
          . For school exam reports, please contact the school office.
        </p>
      </div>
    </section>
  </Page>
);

export default Results;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Blogs.scss";
import { fetchArticles } from "../../api/content";
import Page from "../../components/site/Page";
import formatDate from "../../components/site/formatDate";

const Blogs = () => {
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | failed

  useEffect(() => {
    let live = true;
    fetchArticles()
      .then((result) => {
        if (!live) return;
        setArticles(result);
        setStatus("ready");
      })
      .catch((error) => {
        console.warn("Articles unavailable:", error.message);
        if (live) setStatus("failed");
      });
    return () => {
      live = false;
    };
  }, []);

  return (
    <Page title="Blogs" lede="Notes from our teachers and staff on learning, technology and school life." sky="dusk">
      <section className="band">
        <div className="site-wrap">
          <div role="status">
            {status === "loading" && <p className="site-lede">Loading articles…</p>}
            {status === "failed" && (
              <p className="site-lede">
                The articles didn’t load. Please refresh the page, or try again in a few minutes.
              </p>
            )}
            {status === "ready" && articles.length === 0 && (
              <p className="site-lede">No articles yet. New ones will appear here.</p>
            )}
          </div>
          <ul className="articles">
            {articles.map((article) => (
              <li key={article.id}>
                <Link to={`/blogs/${article.id}`}>
                  <img src={article.image} alt="" />
                  <div>
                    <h2>{article.title}</h2>
                    <time dateTime={article.date}>{formatDate(article.date)}</time>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  );
};

export default Blogs;

import DOMPurify from "dompurify";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./SingleBlog.scss";
import { fetchArticle } from "../../../api/content";
import Page from "../../../components/site/Page";
import formatDate from "../../../components/site/formatDate";

// The CMS is not fully trusted, so scripts, embeds, forms and inline styling are
// removed before its HTML reaches the page.
const clean = (html) =>
  DOMPurify.sanitize(html, {
    FORBID_TAGS: ["style", "iframe", "form", "input", "button"],
    FORBID_ATTR: ["style", "class", "id", "width", "height"],
  });

const MESSAGES = {
  loading: { title: "Loading article…" },
  missing: {
    title: "We can’t find that article",
    lede: "It may have been removed, or the link may be wrong.",
  },
  failed: {
    title: "The article didn’t load",
    lede: "The school’s server isn’t answering. Please try again in a few minutes.",
  },
};

const SingleBlog = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | missing | failed

  useEffect(() => {
    let live = true;
    setStatus("loading");
    fetchArticle(id)
      .then((result) => {
        if (!live) return;
        setArticle(result);
        setStatus(result ? "ready" : "missing");
      })
      .catch((error) => {
        console.warn("Article unavailable:", error.message);
        if (live) setStatus(error.status === 404 ? "missing" : "failed");
      });
    return () => {
      live = false;
    };
  }, [id]);

  if (status !== "ready") {
    return (
      <Page
        {...MESSAGES[status]}
        sky="dusk"
        actions={
          status !== "loading" && (
            <Link to="/blogs" className="site-btn">
              See all articles
            </Link>
          )
        }
      />
    );
  }

  return (
    <Page title={article.title} lede={formatDate(article.date)} sky="dusk">
      <article className="band article">
        <div className="site-wrap">
          <img className="article__cover" src={article.cover} alt="" />
          <div className="prose" dangerouslySetInnerHTML={{ __html: clean(article.html) }} />
          <p className="band__foot">
            <Link to="/blogs" className="site-link">
              See all articles
            </Link>
          </p>
        </div>
      </article>
    </Page>
  );
};

export default SingleBlog;

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchArticles } from "../../../api/content";
import { CONTACT } from "../../../components/site/siteLinks";
import { EmFetchData, SelectNoteboard } from "../../../redux/EmSlice";
import formatDate from "../../../components/site/formatDate";
import useRemote from "../../../components/site/useRemote";

const BOARDS = ["Events", "Circular", "Activity"];

const News = () => {
  const dispatch = useDispatch();
  const board = useSelector(SelectNoteboard);
  const articles = useRemote(fetchArticles, []);

  useEffect(() => {
    dispatch(EmFetchData());
  }, [dispatch]);

  const notices = BOARDS.map((name, i) => ({ name, ...board[i] })).filter(
    (notice) => notice.event_title || notice.event_description
  );

  return (
    <section className="news">
      <div className="site-wrap">
        <h2 className="site-h2">Notices and news</h2>

        {notices.length > 0 ? (
          <ul className="news__board">
            {notices.map((notice) => (
              <li key={notice.name}>
                <h3>{notice.name}</h3>
                <p className="news__date">{notice.event_date}</p>
                <p className="news__title">{notice.event_title}</p>
                <p>{notice.event_description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="site-lede news__empty">
            No notices are posted right now. For dates and circulars, call the school office on{" "}
            <a href={CONTACT.phones[0].href}>{CONTACT.phones[0].label}</a>.
          </p>
        )}

        {articles.length > 0 && (
          <ul className="news__articles">
            {articles.slice(0, 3).map((article) => (
              <li key={article.id}>
                <Link to={`/blogs/${article.id}`}>
                  <img src={article.image} alt="" loading="lazy" />
                  <h3>{article.title}</h3>
                  <time dateTime={article.date}>
                    {formatDate(article.date)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default News;

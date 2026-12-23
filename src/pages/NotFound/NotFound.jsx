import { Link } from "react-router-dom";
import Page from "../../components/site/Page";

const NotFound = () => (
  <Page
    title="We can’t find that page"
    lede="The link may be old, or the address may have a typing mistake in it."
    actions={
      <Link to="/" className="site-btn">
        Go to the home page
      </Link>
    }
  />
);

export default NotFound;

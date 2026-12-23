import { Link } from "react-router-dom";

export const Testbar = () => {
  return (
    <>
      <div className="testbar">
        <div className="flx aic jcc">
          <Link to={"/test"} className="testlink">
            Test Page
          </Link>
          <Link to={"/"} className="testlink">
            Home Page
          </Link>
        </div>
      </div>
    </>
  );
};

import React from "react";
import "./ExploreCard.scss";
import { IA } from "../../../assets";
import Btn from "../../actions/Button/Btn";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const ExploreCard = ({ url, thumbnail, title }) => {
  return (
    <div className="e_card flx flxdc jcc">
      <HashLink to={`about/infrastructure#${url}`}>
        {/* <Link to={`about/infrastructure#${url}`}> */}
        {/* <a href={`about/infrastructure#${url}`}> */}
        <div className="e_card-thumbnail flx jcc">
          <img src={thumbnail} alt="" className="w100" />
        </div>
        <div className="e_card-title tac txt_blue">
          <h3 className="p0 m0">{title}</h3>
        </div>
        {/* </a> */}
        {/* </Link> */}
      </HashLink>
    </div>
  );
};

export default ExploreCard;

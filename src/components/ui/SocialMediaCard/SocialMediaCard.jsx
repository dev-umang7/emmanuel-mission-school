import React from "react";
import "./SocialMediaCard.scss";
import { Insta, SM_insta } from "../../../assets";
import { Link } from "react-router-dom";

const SocialMediaCard = ({ url, icon, screenshot }) => {
  return (
    <div className="smcard flx flxdc jcc posrel">
      <Link to={url} className="tdn">
        <div className="smcard_icon tac ">
          <img src={icon} alt="" className="w50" />
        </div>

        <div className="smcard_img">
          <img src={screenshot} alt="" className="w100" />
        </div>
      </Link>
    </div>
  );
};

export default SocialMediaCard;

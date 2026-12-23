import React from "react";
import "./AcademicCard.scss";
import { IA } from "../../../assets";
import Btn from "../../actions/Button/Btn";
import { NavLink } from "react-router-dom";

const AcademicCard = ({ icon, title, para, btnclick, url }) => {
  return (
    <div className="ac_card flx flxdc jcc">
      <div className="ac_card-icon flx jcc">
        <img src={icon} alt="" className="w50" />
      </div>
      <div className="ac_card-title tac txt_blue">
        <h3 className="p0 m0">{title}</h3>
      </div>
      <div className="ac_card-para txt_blue">
        <p className="tac p0 m0 fw500">{para}</p>
      </div>
      <div className="ac_card-btn tac">
        <a href={url}>
          <Btn>Read More</Btn>
        </a>
      </div>
    </div>
  );
};

export default AcademicCard;

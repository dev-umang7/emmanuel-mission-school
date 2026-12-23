import React from "react";
import "./PageTitle.scss";
import SectionTitle from "../SectionTitle/SectionTitle";

const PageTitle = ({ title, width = "30%", fontSize = ".6em", rest = "" }) => {
  return (
    <div className={`PageTitle ${rest}`}>
      <div className="flx jcc">
        <div
          style={{ fontSize: fontSize, width: width }}
          className="section_title"
        >
          <div className="tac col_scblue">
            <h2>{title}</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageTitle;

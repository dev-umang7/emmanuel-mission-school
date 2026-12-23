import React from "react";
import "./SectionTitle.scss";

const SectionTitle = ({ title, width = "30%", rest }) => {
  return (
    <div className={`section_title ${rest}`} style={{ width: width }}>
      <div className="tac col_scblue">
        <h2 className="fw800 sc_col-blue ">{title}</h2>
      </div>
    </div>
  );
};

export default SectionTitle;

import React from "react";
import "./NoteBoard.scss";

const NoteBoard = ({noteboard, date, title, para }) => {
  return (
    <div className="noteboard">
      <div className="noteboard_title tac">
        <h3 className="p0 m0">{noteboard}</h3>
      </div>

      <div className="noteboard_content">
        <div className="date">
          {" "}
          <p>{date}</p>
        </div>
        <div className="event_title">
          <h4 className="m0">{title}</h4>
        </div>
        <div className="event_para">
          <p>{para}</p>
        </div>
      </div>
    </div>
  );
};

export default NoteBoard;

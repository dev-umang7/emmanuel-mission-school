import React from "react";
import "./Btn.scss";

const Btn = ({ children, click = () => {}, disabled = false, rest }) => {
  return (
    <>
      <button onClick={click} className={`embtn ${rest}`} disabled={disabled}>
        {children}
      </button>
    </>
  );
};

export default Btn;

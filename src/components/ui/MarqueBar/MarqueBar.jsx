import React from "react";
import "./MarqueBar.scss";

const MarqueBar = ({text}) => {



  return (
    <div className="marquebar w100 bg-lblue" >
      <marquee direction="left" className="marquebar_text fw600" scrollamount="6">
       {text}
      </marquee>
    </div>
  );
};

export default MarqueBar;

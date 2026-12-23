import React from "react";
import "./GallerySlider.scss";
import { BAN_1, BAN_2, BAN_3 } from "../../../assets";

const GallerySlider = ({
  title,
  imgs = [],
  currindex,
  forward,
  back,
  rest,
}) => {
  console.log("images", imgs);

  return (
    <section className={`slider-section ${rest}`}>
      <div className="outer-container">
        <div className="slider-container">
          <div className="slider">
            <div className="slide left-slide">
              <img src={imgs[currindex - 1]} alt="Slide 1" />
            </div>
            <div className="slide center-slide">
              <img src={imgs[currindex]} alt="Slide 2" />
            </div>
            <div className="slide right-slide">
              <img src={imgs[currindex + 1]} alt="Slide 3" />
            </div>
          </div>
          <div className="slider-navigation">
            <button className="prev" onClick={back}>
              ⯇
            </button>
            <button className="next" onClick={forward}>
              ⯈
            </button>
          </div>
        </div>
        <div className="slider-caption">
          <h2>{title}</h2>
        </div>
      </div>
    </section>
  );
};

export default GallerySlider;

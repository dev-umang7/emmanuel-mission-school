import React, { useEffect, useRef, useState } from "react";
import { Splide, SplideSlide, SplideTrack } from "@splidejs/react-splide";
import "./FocusCenterSlider.scss";
import { BAN_1, BAN_2, BAN_3 } from "../../../assets";
import Container from "@mui/material/Container";

const FocusCenterSlider = () => {
  const [imgs, setimgs] = useState([]);
  const [current, setCurrent] = useState(1);
  const slideRef = useRef();

  const handleCurrent = (num) => {
    setCurrent();
  };

  const fetchit = async () => {
    try {
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/media/?per_page=15"
      );
      let revice = await fetchNew.json();
      let storeImgs = await revice.map((item) => item.source_url);

      setimgs(storeImgs);

      // console.log(revice);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="FocusCenterSlider">
      <Container maxWidth="lg">
        <div className="sliderBox flx posrel">
          <div className="sliderBox__img posab">
            <img src={BAN_1} alt="" width={"100%"} />
          </div>
          <div className="sliderBox__img posab">
            <img src={BAN_1} alt="" width={"100%"} />
          </div>
          <div className="sliderBox__img posab">
            <img src={BAN_1} alt="" width={"100%"} />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default FocusCenterSlider;

// FocusCenterSlider

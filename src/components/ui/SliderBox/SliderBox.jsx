import React, { useEffect, useState } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "./SliderBox.scss";
import { BAN_1, BAN_2, BAN_5, BAN_6, BAN_7, HM, IA } from "../../../assets";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
const SliderBox = () => {
  const [sliderImages, setSliderImages] = useState([]);

  const fetchitt = async () => {
    try {
      // Step 1: Fetch the main API
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/spotlight?_embed"
      );
      let allSpotlight = await fetchNew.json();

      let filterOutSpotlight = await allSpotlight.filter(
        (item) => item.id === 1000982
      ); // Home Slider ID

      // Step 2: Fetch all "details_url" in parallel
      let detailsPromises = filterOutSpotlight[0].acf.spotlight.map((imgid) =>
        fetch(
          `https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${imgid}`
        )
          .then((res) => res.json())
          .then((item) => item.source_url)
      );

      // Step 3: Wait for all detail fetches to complete
      let details = await Promise.all(detailsPromises);

      setSliderImages(details);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchitt();
  }, []);

  return (
    <div className="SliderBox">
      <Splide
        options={{
          rewind: true,
          autoScroll: {
            speed: 2,
          },
        }}
        extensions={{ AutoScroll }}
        aria-label="My Favorite Images"
      >
        {sliderImages.map((item) => (
          <SplideSlide>
            <img src={item} alt="Image 1" />
          </SplideSlide>
        ))}
      </Splide>
    </div>
  );
};

export default SliderBox;

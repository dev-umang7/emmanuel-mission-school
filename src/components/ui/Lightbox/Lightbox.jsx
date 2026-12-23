import React, { useEffect, useState } from "react";

import Container from "@mui/material/Container";

import LightGallery from "lightgallery/react";

// import styles
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

// If you want you can use SCSS instead of css
// import "lightgallery/scss/lightgallery.scss";
// import "lightgallery/scss/lg-zoom.scss";

// import plugins if you need
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import "./Lightbox.scss";
import { IA } from "../../../assets";

const ImgGrid = ({ item }) => {
  return (
    <>
      <div className="imgbox">
        <img alt="img1" src={item} className="img" />
      </div>
    </>
  );
};

const Lightbox = () => {
  const [imgviews, setImgViews] = useState([]);

  const fetchit = async () => {
    try {
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/media/?per_page=15"
      );
      let revice = await fetchNew.json();

      let storeImgs = await revice.map((item) => item.source_url);

      setImgViews(storeImgs);

      console.log(revice);
    } catch (error) {
      console.log(error);
    }
  };

  console.log("imgviews", imgviews);

  useEffect(() => {
    fetchit();
  }, []);

  const onInit = () => {
    console.log("lightGallery has been initialized");
  };

  return (
    <div className="Lightbox">
      <Container maxWidth="xl">
        <LightGallery
          onInit={onInit}
          speed={500}
          elementClassNames="img-containers"
          plugins={[lgThumbnail, lgZoom]}
        >
          {imgviews && imgviews.map((item) => <ImgGrid item={item} />)}
        </LightGallery>
      </Container>
    </div>
  );
};

export default Lightbox;

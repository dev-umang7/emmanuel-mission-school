import React, { useEffect, useState } from "react";
import "./Test.scss";

import {
  AcademicCard,
  BlogCard,
  ContactForm,
  DirectorIntro,
  ExploreCard,
  Footer,
  GalleryGrid,
  GallerySlider,
  NoteBoard,
  PageTitle,
  SectionTitle,
  SocialMediaCard,
} from "../../components/ui";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import FocusCenterSlider from "../../components/ui/FocusCenterSlider/FocusCenterSlider";

const Test = () => {
  const [imgs, setimgs] = useState([]);

  const fetchit = async () => {
    try {
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/spotlight?_embed"
      );
      let revice = await fetchNew.json();

      let spotlightImages = revice[0]._embedded["acf:attachment"].map(
        (item) => item.source_url
      );

      let storeImgs = await revice.map((item) => item.source_url);

      setimgs(storeImgs);

      console.log("storeImgs", spotlightImages);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchit();
  }, []);

  // console.log(imgs);

  return (
    <div>
      <h2>Test</h2>

      <Container maxWidth="xl">
        <GallerySlider />
      </Container>
    </div>
  );
};

export default Test;

import React, { useEffect, useState } from "react";
import "./PhotoGallery.scss";
import { Base } from "../../Templates";
import { GallerySlider, PageTitle } from "../../components/ui";
import Lightbox from "../../components/ui/Lightbox/Lightbox";
import Container from "@mui/material/Container";

const PhotoGallery = () => {
  const [gallery, setGallery] = useState({
    cultural: [],
    academic: [],
    littleChamps: [],
  });

  const [culturalCurr, setCulturalCurr] = useState(1);
  const [academicCurr, setAcademicCurr] = useState(1);
  const [littleChampsCurr, setlittleChampsCurr] = useState(1);

  const onBackClickCul = () => {
    if (culturalCurr === 0) {
      return;
    } else {
      setCulturalCurr((prev) => prev - 1);
    }
  };

  const onBackClickAca = () => {
    if (academicCurr === 0) {
      return;
    } else {
      setAcademicCurr((prev) => prev - 1);
    }
  };
  const onBackClickLil = () => {
    if (littleChampsCurr === 0) {
      return;
    } else {
      setlittleChampsCurr((prev) => prev - 1);
    }
  };

  // ********************************************************
  const onForwardClickCul = () => {
    if (culturalCurr === gallery.cultural.length - 1) {
      return;
    } else {
      setCulturalCurr((prev) => prev + 1);
    }
  };
  const onForwardClickAca = () => {
    if (academicCurr === gallery.academic.length - 1) {
      return;
    } else {
      setAcademicCurr((prev) => prev + 1);
    }
  };

  const onForwardClickLil = () => {
    if (littleChampsCurr === gallery.littleChamps.length - 1) {
      return;
    } else {
      setlittleChampsCurr((prev) => prev + 1);
    }
  };

  const fetchitt = async () => {
    try {
      // Step 1: Fetch the main API
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/spotlight?_embed"
      );
      let allSpotlight = await fetchNew.json();

      // Filter Culture Events
      let filterOut_culture = await allSpotlight.filter(
        (item) => item.id === 1000735
      )[0].acf.spotlight;

      let filterOut_academics = await allSpotlight.filter(
        (item) => item.id === 1000734
      )[0].acf.spotlight;

      let filterOut_littlechamps = await allSpotlight.filter(
        (item) => item.id === 1000730
      )[0].acf.spotlight;

      console.log("f_c", filterOut_culture);

      // ****************************************************************************

      // Step 2: Fetch all "details_url" in parallel
      let culturePromises = await Promise.all(
        filterOut_culture.map((imgid) =>
          fetch(
            `https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${imgid}`
          )
            .then((res) => res.json())
            .then((item) => item.source_url)
        )
      );
      // Step 2: Fetch all "details_url" in parallel
      let academicsPromises = await Promise.all(
        filterOut_academics.map((imgid) =>
          fetch(
            `https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${imgid}`
          )
            .then((res) => res.json())
            .then((item) => item.source_url)
        )
      );
      // Step 2: Fetch all "details_url" in parallel
      let littlechampsPromises = await Promise.all(
        filterOut_littlechamps.map((imgid) =>
          fetch(
            `https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${imgid}`
          )
            .then((res) => res.json())
            .then((item) => item.source_url)
        )
      );

      // Step 3: Wait for all detail fetches to complete
      // let details = await Promise.all(culturePromises);

      setGallery({
        cultural: culturePromises,
        academic: academicsPromises,
        littleChamps: littlechampsPromises,
      });

      // console.log("d_c", culturePromises);
      // console.log("d_a", academicsPromises);
      // console.log("d_l", littlechampsPromises);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchitt();
  }, []);

  console.log(gallery);

  return (
    <Base>
      <PageTitle title={"PHOTO GALLERY"} />

      <div className="spacer"></div>

      <div className="photogallery">
        <Container maxWidth="xl">
          <GallerySlider
            title={"ACADEMIC ACTIVITIES & AWARDS"}
            imgs={gallery.academic}
            currindex={academicCurr}
            back={onBackClickAca}
            forward={onForwardClickAca}
          />
          <div className="spacer"></div>
          <GallerySlider
            title={"CULTURAL EVENTS"}
            imgs={gallery.cultural}
            currindex={culturalCurr}
            back={onBackClickCul}
            forward={onForwardClickCul}
            rest={"gallery_bg_blue"}
          />
          <div className="spacer"></div>
          <GallerySlider
            title={"LITTLE CHAMPS"}
            imgs={gallery.littleChamps}
            currindex={littleChampsCurr}
            back={onBackClickLil}
            forward={onForwardClickLil}
            rest={"gallery_bg_orange"}
          />
        </Container>
      </div>
    </Base>
  );
};

export default PhotoGallery;
// const fetchit = async () => {
//   try {
//     let fetchNew = await fetch(
//       "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/spotlight?_embed"
//     );
//     let data = await fetchNew.json();

//     let academicImg = data[1]._embedded["acf:attachment"].map(
//       (item) => item.source_url
//     );
//     let culturalImg = data[2]._embedded["acf:attachment"].map(
//       (item) => item.source_url
//     );
//     let littleChamps = data[3]._embedded["acf:attachment"].map(
//       (item) => item.source_url
//     );

//     setGallery({
//       cultural: culturalImg,
//       academic: academicImg,
//       littleChamps: littleChamps,
//     });

//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// };

// useEffect(() => {
//   fetchit();
// }, []);

// ********************************************

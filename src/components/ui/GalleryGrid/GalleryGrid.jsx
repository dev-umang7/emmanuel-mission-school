import React, { useEffect, useState } from "react";
import "./GalleryGrid.scss";
import { Box, Button, Container, Modal } from "@mui/material";
import SectionTitle from "../SectionTitle/SectionTitle";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 800,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

const GalleryGrid = () => {
  const [imgs, setimgs] = useState([]);
  const [imgModalIndex, setimgModalIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const fetchitt = async () => {
    try {

      // Step 1: Fetch the main API
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/spotlight?_embed"
      );
      let allSpotlight = await fetchNew.json();

      let filterOutSpotlight = await allSpotlight
        .filter((item) => item.id === 1000736);

      // Step 2: Fetch all "details_url" in parallel  
      let detailsPromises = filterOutSpotlight[0].acf.spotlight.map(imgid =>
        fetch(`https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${imgid}`).then(res => res.json()).then((item) => item.source_url)
      );

      // Step 3: Wait for all detail fetches to complete
      let details = await Promise.all(detailsPromises);

      setimgs(details);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchitt()
  }, []);



  const handleImgModal = (img) => {
    // find index of image in array
    let imgIndex = imgs.indexOf(img);

    setimgModalIndex(imgIndex);

    handleOpen();
  };

  const handleImgLeft = () => {
    if (imgModalIndex === 0) {
      return;
    }

    setimgModalIndex((prev) => prev - 1);
  };
  const handleImgright = () => {
    if (imgModalIndex === imgs.length - 1) {
      return;
    }

    setimgModalIndex((prev) => prev + 1);
  };

  console.log(imgs);

  return (
    <div>
      <Container maxWidth="xl">
        <div className="newGalleryGrid">
          <div className="column">
            <div className="subColumn">
              {imgs.slice(0, 8).map((item) => (
                <img
                  src={item}
                  className="galleryImg"
                  onClick={() => handleImgModal(item)}
                />
              ))}
            </div>
          </div>
          <div className="column">
            <div className="p2 dmn spotlight-head">
              <SectionTitle title={"EMMANUEL’S SPOTLIGHT"} width="80%" />
            </div>
            <div className="subColumn">
              {imgs.slice(8, 14).map((item) => (
                <img
                  src={item}
                  className="galleryImg"
                  onClick={() => handleImgModal(item)}
                />
              ))}
            </div>
          </div>
          <div className="column">
            <div className="subColumn">
              {imgs.slice(14, 22).map((item) => (
                <img
                  src={item}
                  className="galleryImg"
                  onClick={() => handleImgModal(item)}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="flx aic jcc">
            <div className="arrow_left">
              <button onClick={handleImgLeft} className="arrowbtn">
                {/* <KeyboardArrowLeftIcon color="blk" /> */}
              </button>
            </div>
            <div className="w100 ofh">
              <img src={imgs[imgModalIndex]} alt="" className="w100" />
            </div>
            <div className="arrow_right">
              <button onClick={handleImgright} className="arrowbtn">
                {/* <ChevronRightIcon /> */}
              </button>
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default GalleryGrid;


/**
 * 
 * 
 * 
  // const fetchit = async () => {
  //   try {
  //     let fetchNew = await fetch(
  //       "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/spotlight?_embed"
  //     );
  //     let data = await fetchNew.json();

  //     let spotlightImg = data[0]._embedded["acf:attachment"].map(
  //       (item) => item.source_url
  //     );

  //     setimgs(spotlightImg);

  //     // console.log(data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // useEffect(() => {
  //   fetchit();
  // }, []);

 */
import React, { useEffect, useState } from "react";
import "./ECalender.scss";
import { Base } from "../../Templates";
import { PageTitle } from "../../components/ui";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { ECAL, UPCOME } from "../../assets";

const ECalender = () => {
  const [post, setPost] = useState({
    ecal_left: "",
    ecal_right: "",
  });

  const fetchit = async () => {
    try {
      let fetchNew = await fetch(
        `https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media?parent=1000832`
      );
      let ecalImg = await fetchNew.json();

      setPost({
        ecal_left: ecalImg[0]?.guid?.rendered,
        ecal_right: ecalImg[1]?.guid?.rendered,
      });

      console.log(singleBlog);
    } catch (error) {
      console.log(error);
    }
  };

  const fetch_Ecal = async () => {
    try {

      // Step 1: Fetch the main API
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/ecalenders?_embed[0]"
      );

      let allEcal = await fetchNew.json();

      let filterOutECalender = await allEcal.filter((item) => item.id === 1000832).map((item => {
        return {
          eleft: item.acf.ecal_left,
          eright: item.acf.ecal_right
        }
      }));

      let appstate = {
        ecal_left: await Promise.resolve(fetch(`https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${filterOutECalender[0].eleft}`).then(res => res.json()).then((item) => item.source_url)),
        ecal_right: await Promise.resolve(fetch(`https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${filterOutECalender[0].eright}`).then(res => res.json()).then((item) => item.source_url)),
      }
      
      
      setPost(appstate);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    // fetchit();

    fetch_Ecal()
  }, []);

  console.log(post);

  return (
    <Base>
      <PageTitle title={"E-CALENDAR"} />

      <div className="spacer"></div>

      <Container maxWidth="lg">
        <Grid container spacing={0} alignItems={"center"}>
          <Grid item lg={6}>
            <div className="p2">
              <img src={post && post.ecal_left} alt="" className="w100" />
            </div>
          </Grid>
          <Grid item lg={6}>
            <div className="p2">
              <img src={post && post.ecal_right} alt="" className="w100" />
            </div>
          </Grid>
        </Grid>
      </Container>
    </Base>
  );
};

export default ECalender;

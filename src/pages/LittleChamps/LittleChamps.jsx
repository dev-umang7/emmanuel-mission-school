import React, { Children, useEffect, useState } from "react";
import "./LittleChamps.scss";
import { Base } from "../../Templates";
import { PageTitle } from "../../components/ui";
import Container from "@mui/material/Container";
import {
  LC_Banner,
  LC_Calender,
  LC_Circle,
  LC_Ecal,
  LC_home,
  LC_info,
  LC_playchild,
  LC_sun,
} from "../../assets";
import { Grid } from "@mui/material";
import { LittleChampsCont } from "../../content/EmmanuelContent";

const LC_title = ({ children }) => {
  return (
    <>
      <h2 className="LC_title">{children}</h2>
    </>
  );
};

const LittleChamps = () => {
  const [post, setPost] = useState({
    ecal_left: "",
    ecal_right: "",
  });

  const fetch_Ecal = async () => {
    try {
      // Step 1: Fetch the main API
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/ecalenders?_embed[0]"
      );

      let allEcal = await fetchNew.json();

      let filterOutECalender = await allEcal
        .filter((item) => item.id === 1000978)
        .map((item) => {
          return {
            eleft: item.acf.ecal_left,
            eright: item.acf.ecal_right,
          };
        });

      let appstate = {
        ecal_left: "",
        ecal_right: await Promise.resolve(
          fetch(
            `https://ebe.emmanuelmissionschool.org/wp-json/wp/v2/media/${filterOutECalender[0].eright}`
          )
            .then((res) => res.json())
            .then((item) => item.source_url)
        ),
      };

      setPost(appstate);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetch_Ecal();
  }, []);

  return (
    <>
      <Base>
        <PageTitle title={"LITTLE CHAMPS"} rest="title_cream" />
        <div className="LittleChamps">
          <section className="LC_playchild posrel p0">
            <img src={LC_playchild} alt="" className="w100" />
            <div className="whiteblur posab"></div>
          </section>

          <section className="LC_About p0 posrel">
            <div className="p2 pm1"></div>

            <div className="LC_About-img">
              <Container maxWidth="lg">
                <Grid container justifyContent={"center"} alignItems={"center"}>
                  <Grid item lg={10}>
                    <div className="tac">
                      <img
                        src={LittleChampsCont.Activites.img}
                        alt=""
                        className="w100 wm80 "
                      />
                    </div>
                  </Grid>
                </Grid>
              </Container>
            </div>
            <div className="LC_About-content">
              <Container maxWidth="lg">
                <div className=" p2 pm1">
                  {LittleChampsCont.Activites.info()}
                </div>
              </Container>
            </div>

            <div className="LC_sun">
              <img src={LC_sun} alt="" className="posab lc_sun" />
            </div>
          </section>

          <section className="LC_Academics lc_bg_cream">
            <Container maxWidth="lg">
              <Grid container spacing={4} alignItems={"center"}>
                <Grid item lg={6}>
                  <div className="LC_Academics-img bodrad2">
                    <img
                      src={LittleChampsCont.Academics.img1}
                      alt=""
                      className="w100 "
                    />
                  </div>
                </Grid>
                <Grid item lg={6}>
                  <div className="LC_Academics-text p2">
                    <LC_title>{LittleChampsCont.Academics.title}</LC_title>
                    {LittleChampsCont.Academics.para1()}
                  </div>
                </Grid>

                <Grid item lg={6}>
                  <div className="LC_Academics-text p2">
                    {LittleChampsCont.Academics.para2()}
                  </div>
                </Grid>
                <Grid item lg={6}>
                  <div className="LC_Academics-img">
                    <img
                      src={LittleChampsCont.Academics.img2}
                      alt=""
                      className="w100"
                    />
                  </div>
                </Grid>
              </Grid>
            </Container>
          </section>

          <section className="LC_banner p0">
            <img src={LC_Banner} alt="" className="w100" />
          </section>

          <section className="LC_CoActivites lc_bg_cream">
            <Container maxWidth="lg">
              <Grid container spacing={4} alignItems={"center"}>
                <Grid item lg={6}>
                  <div className="LC_CoActivites-img bodrad2">
                    <img
                      src={LittleChampsCont.CoActivites.img1}
                      alt=""
                      className="w100 "
                    />
                  </div>
                </Grid>
                <Grid item lg={6}>
                  <div className="LC_CoActivites-text p2">
                    <LC_title>{LittleChampsCont.CoActivites.title}</LC_title>
                    {LittleChampsCont.CoActivites.para1()}
                  </div>
                </Grid>
              </Grid>
              <div>{LittleChampsCont.CoActivites.para2()}</div>
            </Container>
          </section>

          <section className="LC_roundchair p0 lc_bg_cream">
            <img src={LC_Circle} alt="" className="w100" />
          </section>

          <section className="LC_youtube lc_bg_cream ">
            <Container maxWidth="lg">
              <div className="pb2 tac">
                <LC_title>{LittleChampsCont.Youtube.title}</LC_title>
              </div>
              <div className="p1"></div>

              <div className="yt_video">
                <iframe
                  // width="1003"
                  // height="564"
                  className="yt_video-full"
                  src="https://www.youtube.com/embed/CdwfdhB-caY"
                  title="Inter House Sports Blitz | Saturday Activities | Emmanuel Mission School 2024-25"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
              </div>

              <Grid container spacing={4} alignItems={"center"}>
                <Grid item lg={6}>
                  <div className="LC_youtube-text p2">
                    {LittleChampsCont.Youtube.para1()}
                  </div>
                </Grid>
                <Grid item lg={6}>
                  <div className="LC_youtube-img bodrad2">
                    <img
                      src={LittleChampsCont.Youtube.img1}
                      alt=""
                      className="w100 "
                    />
                  </div>
                </Grid>
                <Grid item lg={6}>
                  <div className="LC_youtube-img bodrad2">
                    <img
                      src={LittleChampsCont.Youtube.img2}
                      alt=""
                      className="w100 "
                    />
                  </div>
                </Grid>
                <Grid item lg={6}>
                  <div className="LC_youtube-text p2 taj">
                    {LittleChampsCont.Youtube.para2()}
                  </div>
                </Grid>
              </Grid>
            </Container>
          </section>

          <section className="LC_Home p0 lc_bg_cream posrel">
            <img src={LC_home} alt="" className="w100" />
            <div className="whiteblur posab"></div>
          </section>

          <section className="LC_Calender">
            <Container maxWidth="lg">
              <div className="LC_Calender-title tac lc_bg_red ">
                <h2>LITTLE CHAMPS MONTHLY CALENDAR</h2>
              </div>

              <Grid container spacing={4} alignItems={"center"}>
                <Grid item lg={6}>
                  <div className="LC_Calender-img">
                    <p>
                      Please view the Little Champs Monthly Calendar to stay up
                      to date with all upcoming events and activities!
                    </p>
                    <img src={LC_Ecal} alt="" className="w100 " />
                  </div>
                </Grid>
                <Grid item lg={6}>
                  <div className="LC_Calender-img bodrad2">
                    <img src={post.ecal_right} alt="" className="w100 " />
                  </div>
                </Grid>
              </Grid>
            </Container>
          </section>
        </div>
        //{" "}
      </Base>
    </>
  );
};

export default LittleChamps;

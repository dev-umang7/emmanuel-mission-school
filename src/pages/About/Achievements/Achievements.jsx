import React from "react";
import "./Achievements.scss";
import { PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import Grid from "@mui/material/Grid";
import { AC_1, AC_2, AC_3 } from "../../../assets";
import Container from "@mui/material/Container";

// Achievements ACHIEVEMENTS
const Achievements = () => {
  return (
    <>
      <Base>
        <PageTitle title={"OUR ACHIEVEMENTS"} width="40%" />
        <div className="Achievements p2">
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid item lg={4}>
                <div className="Achievements_img">
                  <img src={AC_1} alt="" className="w100" />
                </div>
              </Grid>
              <Grid item lg={4}>
                <div className="Achievements_img">
                  <img src={AC_2} alt="" className="w100" />
                </div>
              </Grid>
              <Grid item lg={4}>
                <div className="Achievements_img">
                  <img src={AC_3} alt="" className="w100" />
                </div>
              </Grid>
            </Grid>
          </Container>
        </div>
      </Base>
    </>
  );
};

export default Achievements;

import React from "react";
import "./About.scss";
import { Base } from "../../Templates";
import { PageTitle } from "../../components/ui";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { AboutContent } from "../../content/EmmanuelContent";
import { ABOUT_DIA } from "../../assets";

const PageTemplate = ({ children }) => {
  return (
    <>
      <Base>
        <PageTitle title={"ABOUT US"} />
        <div className="headmargin"></div>
        {children}
      </Base>
    </>
  );
};

const Timeline = ({ index, title }) => {
  const align = index % 2 === 0 ? "start" : "flex-end";
  const bodRad = index % 2 === 0 ? "bod_tl_rad" : "bod_tr_rad";

  return (
    <>
      <div className={`Timeline `}>
        <Grid container spacing={0} flexDirection={"column"}>
          <Grid
            item
            lg={6}
            overflow={"hidden"}
            alignSelf={align}
            className={`w50 ${bodRad}`}
          >
            <div
              className={`Timeline_text w100 tac ${
                index % 2 === 0 ? "gd_tr" : "gd_tl"
              }`}
            >
              <h3>{title}</h3>
            </div>
          </Grid>
        </Grid>
      </div>
    </>
  );
};

const About = () => {
  return (
    <>
      <PageTemplate>
        <div className="About ">
          <div className="spacer"></div>
          {/* Test About component */}
          <Container maxWidth="lg">
            <div className="About_timeline posrel">
              <div className="horline posab"></div>
              <div className="flx jcc">
                <div className="About_subhead tac  ">
                  <h2>OUR VALUES</h2>
                </div>
              </div>
              {AboutContent.OurValues.map((item, i) => (
                <Timeline index={i} title={item.title} />
              ))}
            </div>
          </Container>

          <div className="sc_bg-lg">
            <div className="About_mstatement posrel ">
              <div className="horline posab t0"></div>

              <Container maxWidth="lg">
                <div className="About_mstatement-box">
                  <div className="flx jcc">
                    <div className="About_subhead tac  ">
                      <h2>MISSION STATEMENT</h2>
                    </div>
                  </div>
                  <div className="About_mstatement-box-content tac">
                    {AboutContent.MissionStatement()}
                  </div>
                </div>
              </Container>
            </div>

            <div className="About_mstatement posrel ">
              <div className="horline posab t0 z"></div>

              <Container maxWidth="lg">
                <div className="About_mstatement-box">
                  <div className="flx jcc">
                    <div className="About_subhead tac  ">
                      <h2>OUR AIM</h2>
                    </div>
                  </div>
                  <div className="aim_diag tac wht">
                    {/* {AboutContent.OurAim()} */}

                    <img src={ABOUT_DIA} alt="" className="w80" />
                  </div>
                </div>
              </Container>
            </div>

            <div className="spacer"></div>
            <div className="spacer"></div>
          </div>
        </div>
      </PageTemplate>
    </>
  );
};

export default About;

import React from "react";
import "./Academics.scss";
import { Base } from "../../Templates";
import { PageTitle, SectionTitle } from "../../components/ui";
import Container from "@mui/material/Container";
import {
  Aca_class,
  Aca_cong,
  Aca_lab,
  Aca_prof,
  COR_BL,
  COR_BR,
  COR_TL,
  COR_TR,
} from "../../assets";
import { Grid } from "@mui/material";
import { AcademicsCont, AcademicsContent } from "../../content/EmmanuelContent";

const ImgBoxAc = ({ src, css }) => {
  return (
    <>
      <div className="">
        <img src={src} alt="" className={` ${css}`} />
      </div>
    </>
  );
};

const SectionHeading = ({ text }) => {
  return (
    <>
      <Container maxWidth="lg">
        <div className="SectionHeading tac">
          <h2 className="m0 p0">{text}</h2>
        </div>
      </Container>
    </>
  );
};

const Academics_pp = ({
  img,
  content,
  radius = "bod-round-rl",
  topcor,
  botcor,
  topcor_class,
  botcor_class,
}) => {
  return (
    <>
      <div className="Academics_pp">
        <Container>
          <div className="posrel">
            <div className={`Academics_pp-box  ${radius}`}>
              <div className="Academics_pp-box-img">
                <img src={img} alt="" className="w100" />
              </div>
              <div className="Academics_pp-box-content  em_g_to_top_bott">
                {content}
              </div>
            </div>

            <img src={topcor} alt="" className={`${topcor_class}`} />
            <img src={botcor} alt="" className={`${botcor_class}`} />
          </div>
        </Container>
      </div>
    </>
  );
};

const Academics = () => {
  return (
    <Base>
      <PageTitle title={"ACADEMICS"} />

      <main className="Academics">
        {/* Completed */}
        <section name="co-curricular-activities" className="coactivites">
          <SectionHeading text={AcademicsCont.Activites.title} />

          <Container>
            <div className="infobox tac">{AcademicsCont.Activites.info()}</div>

            <Academics_pp
              img={AcademicsCont.Activites.img}
              content={
                <>
                  <Grid
                    container
                    justifyContent={"center"}
                    alignItems={"center"}
                  >
                    {AcademicsCont.Activites.points.map((item) => (
                      <Grid item lg={6}>
                        <div className="pointbox W100">
                          <div className="pointbox-title tac">
                            <h3>{item.title}</h3>
                          </div>
                          <div className="pointbox-content">
                            <p>{item.content}</p>
                          </div>
                        </div>
                      </Grid>
                    ))}
                  </Grid>
                </>
              }
              topcor={COR_TR}
              topcor_class={"cor_tr"}
              botcor={COR_BL}
              botcor_class={"cor_bl"}
            />
          </Container>
        </section>

        <section name="awards" className="lblue">
          <SectionHeading text={AcademicsCont.Awards.title} />
          <Container>
            <Grid container>
              <Grid item lg={6}>
                <div className="ofh">
                  <img src={AcademicsCont.Awards.img} alt="" className="w100" />
                </div>
              </Grid>
              <Grid item lg={6}>
                <div className="p2">{AcademicsCont.Awards.info()}</div>
              </Grid>
            </Grid>

            <div className="tac p1">{AcademicsCont.Awards.bottomLine()}</div>
          </Container>
        </section>

        <section name="Examination" className="">
          <SectionHeading text={AcademicsCont.Exam.title} />

          <Container>
            <Academics_pp
              img={Aca_class}
              content={
                <>
                  <div className="exambox posrel ">
                    <div className="exambox_dot"></div>
                    <Grid container spacing={0}>
                      <Grid item>
                        <div className="exambox_text tac">
                          {AcademicsCont.Exam.info()}
                        </div>
                      </Grid>
                      <Grid item>
                        <div className="exambox_points">
                          <Grid container spacing={0} justifyContent={"center"}>
                            {AcademicsCont.Exam.points.map((item, i) => (
                              <Grid item lg={7}>
                                <div
                                  className={`${
                                    i % 2 === 0
                                      ? "spacebox-right"
                                      : "spacebox-left"
                                  }`}
                                ></div>
                                <div
                                  className={`exambox_points-box tac ${
                                    i % 2 === 0
                                      ? "bod-round-lr3"
                                      : "bod-round-rl3"
                                  }`}
                                >
                                  <h3>{item.title}</h3>
                                  {item.content()}
                                </div>
                              </Grid>
                            ))}
                          </Grid>
                        </div>
                      </Grid>
                      <Grid item>
                        <div className="exambox_bottomtext">
                          {AcademicsCont.Exam.bottomLine()}
                        </div>
                      </Grid>
                    </Grid>
                  </div>
                </>
              }
              topcor={COR_TL}
              topcor_class={"cor_tl"}
              botcor={COR_BR}
              botcor_class={"cor_br"}
              radius={"bod-round-lr"}
            />
          </Container>
        </section>

        <section name="syllabus" className="lblue">
          <SectionHeading text={AcademicsCont.Syllabus.title} />
          <Container>
            <Grid container>
              <Grid item lg={6}>
                <div className="p2">{AcademicsCont.Syllabus.info()}</div>
              </Grid>

              <Grid item lg={6}>
                <div className="ofh">
                  <div className="headmargin"></div>
                  <img
                    src={AcademicsCont.Syllabus.img}
                    alt=""
                    className="w100"
                  />
                </div>
              </Grid>
            </Grid>

            <div className="tac p1">{AcademicsCont.Syllabus.bottomLine()}</div>
          </Container>
        </section>

        <section name="HOD" className="">
          <SectionHeading text={AcademicsCont.HOD.title} />

          <Container>
            <Academics_pp
              img={AcademicsCont.HOD.img}
              content={
                <>
                  <div className="exambox posrel">
                    <div className="exambox_dot"></div>
                    <Grid container spacing={0}>
                      <Grid item>
                        <div className="exambox_text tac">
                          {AcademicsCont.HOD.info()}
                        </div>
                      </Grid>
                      <Grid item>
                        <div className="exambox_points">
                          <Grid container spacing={0} justifyContent={"center"}>
                            {AcademicsCont.HOD.points.map((item, i) => (
                              <Grid item lg={7}>
                                <div
                                  className={`${
                                    i % 2 === 0
                                      ? "spacebox-right"
                                      : "spacebox-left"
                                  }`}
                                ></div>
                                <div
                                  className={`exambox_points-box tac ${
                                    i % 2 === 0
                                      ? "bod-round-lr3"
                                      : "bod-round-rl3"
                                  }`}
                                >
                                  <h3>{item.title}</h3>
                                  {item.content()}
                                </div>
                              </Grid>
                            ))}
                          </Grid>
                        </div>
                      </Grid>
                      <Grid item>
                        <div className="exambox_bottomtext">
                          {AcademicsCont.HOD.bottomLine()}
                        </div>
                      </Grid>
                    </Grid>
                  </div>
                </>
              }
              topcor={COR_TL}
              topcor_class={"cor_tl"}
              botcor={COR_BR}
              botcor_class={"cor_br"}
              radius={"bod-round-lr"}
            />
          </Container>
        </section>
      </main>

      <div className="spacer"></div>
    </Base>
  );
};

export default Academics;

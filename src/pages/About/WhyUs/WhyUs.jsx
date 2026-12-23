import React from "react";
import "./WhyUs.scss";
import { PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import { Container, Grid } from "@mui/material";
import { AdmissionContent } from "../../../content/EmmanuelContent";
import {
  WHY_US_FRAME,
  WHY_US_IMG1,
  WHY_US_IMG2,
  WHY_US_IMG3,
} from "../../../assets";

const WhyUs = () => {
  return (
    <Base>
      <PageTitle title={"WHY US ?"} />
      <div className="WhyUs  p2">
        <div className="headmargin"></div>
        <Container maxWidth="lg">
          <div className="whyus-head">
            <img src={WHY_US_FRAME} alt="" className="w100" />
          </div>

          <Grid container direction={"row"}>
            <Grid item lg={4}>
              <div className="whyus_content p1 taj">
                <p>
                  At Emmanuel Mission School, education surpasses the boundaries
                  of conventional schooling. We are deeply committed to
                  instilling a lifelong passion for learning in every student
                  who enters our institution. Our curriculum goes beyond mere
                  lessons; It is thoughtfully designed to offer a range of
                  learning experiences aimed at igniting curiosity, nurturing
                  critical thinking, and fostering creativity.
                </p>
              </div>
              <div className="whyus_img p1">
                <img src={WHY_US_IMG1} alt="" className="w100" />
              </div>
            </Grid>
            <Grid item lg={4}>
              <div className="whyus_img p1">
                <img src={WHY_US_IMG2} alt="" className="w100" />
              </div>
              <div className="whyus_content pxy2 taj">
                <p>
                  Our mission is unequivocal: to cultivate leaders of integrity,
                  empathy, and strong teamwork skills. Through collaborative
                  projects and diverse extracurricular activities, we foster a
                  spirit of sportsmanship and camaraderie that transcends the
                  confines of the classroom. The school transcends the
                  traditional concept of an educational institution; it embodies
                  a vibrant community where individuality is revered, and
                  excellence is the standard. We are committed to empowering our
                  students to embrace their unique talents and pursue their
                  passions with unwavering determination. We invite you to join
                  us at Emmanuel Mission School and embark on a journey of
                  discovery, growth, and achievement. Together, let us unlock
                  the boundless potential within each of us. Become a part of
                  our legacy of champions and dare to dream big. Your path to
                  greatness begins here.
                </p>
              </div>
            </Grid>
            <Grid item lg={4}>
              <div className="whyus_content p1 taj">
                <p>
                  At Emmanuel Mission School, we don't simply educate—we ignite
                  a passion for learning that lasts a lifetime. In our
                  classrooms, students aren't just passive recipients of
                  information; they're active participants in their learning
                  journey. We cultivate an environment where questioning is
                  encouraged, and where students are empowered to explore,
                  experiment, and discover. Grounded in our rich heritage and
                  cultural legacy, we impart to our students a profound
                  appreciation for their origins while simultaneously nurturing
                  aspirations for excellence. Our committed mentors cultivate a
                  culture of inquiry and analytical thinking, guiding students
                  to realize their potential across all facets of their lives.
                </p>
              </div>
              <div className="whyus_img p1">
                <img src={WHY_US_IMG3} alt="" className="w100" />
              </div>
            </Grid>
          </Grid>
        </Container>
        <div className="headmargin"></div>
      </div>
    </Base>
  );
};

export default WhyUs;

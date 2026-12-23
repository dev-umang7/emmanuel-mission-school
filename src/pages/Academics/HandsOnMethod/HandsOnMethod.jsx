import React from "react";
import "./HandsOnMethod.scss";
import { Base } from "../../../Templates";
import { PageTitle } from "../../../components/ui";
import Container from '@mui/material/Container'
import { Box, Grid } from "@mui/material";
import { HOM1, HOM2, HOM3, HOM4 } from "../../../assets";


const HandsOnMethod = () => {
  return (
    <>
      <Base>
        <PageTitle title={"HANDS ON METHOD"} />

        <div className="quote-section">
          <div className="quote-container">
            <p>
              Indian Education System strongly believe on the principle of '3H'
              i.e., Head, Hand, and Heart, said Gandhi Ji. The Hands on Method
              also relies on the same principle. This method is a purely
              kinesthetic form of learning which emphasises on 'learning by
              doing'.
            </p>
          </div>
        </div>

        <div className="holistic-developement-section tac gradient-bt">

          <Box sx={{ paddingBlock: 6 }}>
            <Container maxWidth="lg">

              <h3>HOLISTIC DEVELOPMENT OF LEARNERS </h3>
              <p>
                We in Emmanuel facilitate the students to absorb information best
                through touch, movement,and motion, and hence students learn more
                easily by doing, exploring and discovering things by themselves.
                According to new amendments done in educational practices, the
                school curricula and pedagogy must aim for the holistic
                development of learners by equipping them with the key of
                experiential learning, and we already have taken steps into it.
              </p>
            </Container>
          </Box>

        </div>

        <div className="three-pillars-section">
          <Box sx={{ paddingBlock: 6 }}>
            <Container maxWidth="lg">

              <div className="header flx jcc aic">
                <div className="title-box">THREE PILLARS OF EDUCATION SYSTEM</div>
              </div>
              <div className="three-pillars-content">
                <div className="three-pillars-text">
                  <p>Our educational system has three significant pillars:</p>
                  <ul>
                    <li>Students</li>
                    <li>Teachers</li>
                    <li>Curriculum</li>
                  </ul>
                  <p>
                    <b>
                      Whereas hands on method contain three constitutional
                      pillars: <br /> here education is:
                    </b>
                  </p>
                  <ul>
                    <li>
                      <strong>For the students</strong>
                    </li>
                    <li>
                      <strong>By the students</strong>
                    </li>
                    <li>
                      <strong>To the students</strong>
                    </li>
                  </ul>
                  <p>
                    Learning by doing is our motive, where teacher and curriculum
                    play subordinate roles. In other words, the Hands on Method is
                    totally child centered, which is the need of the current
                    scenario.
                  </p>
                </div>
                <div class="three-pillars-image">
                  <img
                    src={HOM1}
                    alt="Student Studying"
                    className="w100"
                  />
                </div>
              </div>
            </Container>
          </Box>
        </div>

        <div className="unique-techniques-section">
          <div className="tac">
            <div className="container unique-techniques-txt gradient-tb">
              <h3>EMMANUEL EMPLOYS UNIQUE TECHNIQUES OF EDUCATION</h3>
              <p>
                We in Emmanuel employ different techniques like ICT, project
                activities, field work, experiments, science exhibitions, etc.
                This way a child develops critical thinking and starts
                discovering new ideas.
              </p>
            </div>
            <div className="image-gallery">
              <div className="image-item">
                <img
                 src={HOM2}
                  // src="/src/assets/HOM_2.jpg"
                  alt="Student at Spell Bee Event"
                />
              </div>
              <div className="image-item">
                <img
                 src={HOM3}
                  // src="/src/assets/HOM_3.jpg"
                  alt="Students at Stargazing Event"
                />
              </div>
              <div className="image-item">
                <img 
                // src="/src/assets/HOM_4.jpg"
                 src={HOM4}
                alt="Student at Book Fair" />
              </div>
            </div>
          </div>
        </div>

        <div className="advantages-section">
          <Box sx={{ paddingBlock: 2 }}>
            <Container maxWidth={'lg'}>
              <div className="tac">
                <h3>ADVANTAGES OF USING HANDS ON METHOD</h3>
              </div>

              <div className="flowchart">
                <div className="row top-row jcsb">
                  <div className="box">
                    It is a more engaging way of learning.
                  </div>
                  <div className="box">It increases memory <br></br> retention.</div>
                </div>

                <div className="row">
                  <div className="box-center">
                    It helps children to enhance their practical knowledge,
                    problem-solving skills, and critical thinking.
                  </div>
                </div>

                <div className="row bottom-row jcsb">
                  <div className="box">
                    It enables the learner to become more creative and
                    self-dependent.
                  </div>
                  <div className="box">
                    It also develops divergent thinking in students.
                  </div>
                </div>
              </div>
              <div className="flx jcc aic">
                <p className="footer-text tac">
                  <b>
                    Our primary aim of teaching the learning process is to
                    motivate children intrinsically. So that Emmanuel Education
                    Goals can be achieved and children may also be able to apply
                    their knowledge at each and every step of their life.
                  </b>
                </p>
              </div>
            </Container>
          </Box>
        </div>
      </Base>
    </>
  );
};

export default HandsOnMethod;

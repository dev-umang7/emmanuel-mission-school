import React from "react";
import "./InnovationEdu.scss";
import { PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import Container from "@mui/material/Container";
import { Box } from "@mui/material";
import { INOV, INOV_edu, INOV_img1 } from "../../../assets";

const InnovationEdu = () => {
  return (
    <>
      <Base>
        <PageTitle title={"INNOVATION IN EDUCATION"} />
        <div>
          <Box sx={{ paddingBlock: 3, textAlign: "center" }}>
            <Container maxWidth="lg">
              <h3>
                “Innovation is piercing the mundane to find the marvelous”
              </h3>
            </Container>
          </Box>
          <div className="Innovation-section tac flx jcc aic gradient-bt">
            <div className="Innovation-content">
              <Container maxWidth="lg">
                <h3>WHAT IS INNOVATION?</h3>
                <p>
                  The Oxford Dictionary defines innovation as the introduction
                  of new things, ideas or ways of doing something. But Is that
                  all what innovation entails? It is such a broad term which
                  makes it hard to define it in a single sentence. Even
                  innovators throughout history have not always known or
                  perceived where their ideas came from and so it is challenging
                  to define what it is that lets them execute their ideas.
                </p>
              </Container>
            </div>
          </div>
          <div className="Innovation-image">
            <img
              src={INOV}
              alt="innovation"
              className="w100"
            />
          </div>
        </div>

        <div className="innovation-education-card">
          <Box sx={{ paddingBlock: 3 }}>
            <Container maxWidth="lg">
              <div className="header flx jcc aic">
                <div className="title-box">INNOVATION IN EDUCATION</div>
              </div>
              <div className="flx jcc aic">
                <div className="card-container">
                  <div className="card-content aic">
                    <img
                      src={INOV_edu}
                      alt="Student working"
                      class="card-image"
                    />
                    <div className="card-text">
                      <p>
                        Innovation in education for CBSE School in Kota
                        transcends&nbsp;technical expertise.
                        Both&nbsp;&lsquo;Innovation&rsquo;&nbsp;and&nbsp;&lsquo;Learning&rsquo;&nbsp;go
                        hand in hand and are interdependent on each other. It is
                        a well-established fact that innovation is driven by
                        learning.
                      </p>
                      <p>
                        Albert Einstein aptly said, “the true sign of
                        intelligence is not knowledge, but imagination.” We may
                        recall numerous movies based on educators using
                        innovative teaching methods that have affected the lives
                        of many. Our Indian cinema doesn't lag behind in
                        featuring such innovative methods in education for CBSE
                        School. Movies like Taare Zameen Par, Super 30 and
                        Hitchki to name a few have always been blockbusters
                        which clearly means that they were liked by the general
                        public.
                      </p>
                      <p>
                        Experimenting and applying different techniques and
                        approaches by educators can undoubtedly be beneficial in
                        teaching.
                      </p>
                    </div>
                  </div>

                  <div className="card-footer">
                    Every educator has a different approach to teaching. While
                    some teachers still have faith in the traditional learning
                    methods, some choose to take the modern route. The need of
                    the hour is for every teacher to be aligned with an
                    innovative approach to teaching to keep their students
                    engaged. Thus, a teacher needs to be able to strike a
                    balance between both traditional as well as modern methods
                    of teaching for CBSE School.
                  </div>
                </div>
              </div>
            </Container>
          </Box>
        </div>

        <div className="ems-content">
          <Container maxWidth="lg">
            <div className="ems-image-section">
              <div className="image-section tac">
                <img
                  src={INOV_img1}
                  alt="Classroom setup for online teaching"
                />
              </div>
            </div>
          </Container>

          <div className="ems-text-section">
            <div className="text-section">
              <Container maxWidth="lg">
                <h3>EMS Teachers Adopting Online Platforms</h3>
                <p>
                  During the COVID-19 pandemic, teachers had to automatically
                  make a shift towards the world of digital learning. In order
                  to not let the learning suffer, teachers had to adopt online
                  platforms for the smooth conduct of their classes along with
                  meetings and webinars with the help of video conferencing
                  platforms like Zoom, Google Meet, Skype, etc.
                </p>
                <p>
                  Teachers of Emmanuel make sure that students stay motivated
                  while learning online because of Digital Infrastructure in our
                  CBSE school. They creatively apply certain techniques that
                  help in keeping the students engaged and holding their much
                  needed interest during long lectures, failing which leave them
                  overwhelmed and less inclined to learn.
                </p>
              </Container>
            </div>
          </div>
        </div>

        <div className="teaching-method-section gradient-bt">
          <Container maxWidth="lg">
            <div className="content-container">
              <div class="content-title">
                <span class="content-title-dot"></span>
                <h3>Innovative Teaching Methods</h3>
                <span class="content-title-dot"></span>
              </div>

              <div class="video-thumbnail">
                <iframe
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/SBC5vHN_-uc?si=H0KvhmkNx1NCA9WY"
                  title="YouTube video player"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
              </div>

              <div class="content-text">
                <p>
                  Teaching is considered to be the most noble profession in the
                  world as it plays an enormous role in the life of each
                  individual. To maintain the nobility of our profession, we at
                  Emmanuel focus on remodeling traditional methods of teaching
                  to make learning easier for our students so that our School is
                  Best resultant CBSE School.
                </p>
                <p>
                  <span class="highlight">Innovative teaching methods</span> are
                  quite helpful in making that possible. For example, in the
                  case of dealing with tiny tots, our teachers nowadays are
                  using flash cards and other modes of visualization. At the
                  same time, when dealing with high schoolers, they prefer to
                  use smart boards to make the world of learning vivid for them.
                </p>
                <p>
                  William Butler Yeats once said, “Education is not the filling
                  of a pail, but the lighting of a fire.” So, it is imperative
                  for us educators to hop on this wagon of innovative teaching
                  to ensure that the education we impart does more than “fill
                  the pail.”
                </p>
              </div>
            </div>
          </Container>
        </div>
      </Base>
    </>
  );
};

export default InnovationEdu;

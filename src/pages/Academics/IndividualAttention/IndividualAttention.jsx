import React from "react";
import "./IndividualAttention.scss";
import { PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { Box } from "@mui/material";
import {
  grad_img1,
  grad_img2,
  IA_card21,
  IA_card22,
  IA_card23,
  IA_role,
} from "../../../assets";

const IndividualAttention = () => {
  return (
    <>
      <Base>
        <PageTitle title={"INDIVIDUAL ATTENTION"} />
        <Box>
          <Container maxWidth="lg">
            <div className="IndividualAttention">
              <div className="IndividualAttention__role">
                <div className="title-box">ROLE OF ‘INDIVIDUAL ATTENTION’</div>
                <div className="IndividualAttention__content">
                  <img src={IA_role} alt="" className="w100 image" />
                  <p className="content">
                    &nbsp;Role of &lsquo;Individual Attention&rsquo;&nbsp; This
                    title might sound very conflicting because, for ages, this
                    practice has scarcely been followed, be it
                    during&nbsp;Gurukul Times&nbsp;or any other time of
                    imparting education because of its very deep and detailed
                    observation. But World has always
                    witnessed&nbsp;&lsquo;Exceptional cases&rsquo;.&nbsp;Let us
                    go back and focus on the&nbsp;learning of the Pandavas. Five
                    Pandavas, all Supreme&nbsp;Masters in their Warfare
                    Technique&nbsp;and in the use of their weapons. To date they
                    are examples and will continue as long as humanity will be
                    on this planet, not to forget their&nbsp;Guru Dronacharya,
                    he could have trained all in one art, but he realized the
                    potential of all in different spheres and hence tutored them
                    accordingly.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </Box>

        <div className="IndividualAttention_card">
          <Box sx={{ flexGrow: 1, paddingY: 2 }}>
            <Grid container spacing={2}>
              {/* First Column */}
              <Grid item xs={4} sm={4}>
                <Box
                  component="img"
                  src={IA_card23}
                  alt="Activity 1"
                  sx={{
                    width: "100%",
                    height: "auto",
                  }}
                />
              </Grid>
              {/* Second Column */}
              <Grid item xs={4} sm={4}>
                <Box
                  component="img"
                  src={IA_card22}
                  alt="Activity 2"
                  sx={{
                    width: "100%",
                    height: "auto",
                  }}
                />
              </Grid>
              {/* Third Column */}
              <Grid item xs={4} sm={4}>
                <Box
                  component="img"
                  src={IA_card21}
                  alt="Activity 3"
                  sx={{
                    width: "100%",
                    height: "auto",
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        </div>

        <div className="IndividualAttention_description">
          <Box sx={{ paddingBlock: 6 }}>
            <Container maxWidth="lg">
              <p>
                Today we at Emmanuel are on the same footing, trying to recreate
                the same examples with our young bundle of overflowing energies,
                i.e., the children. We give them ample opportunities like
                Sports, NCC, Dramatics, various talent hunt competitions, Music
                classes to name a few, then gradually and steadily we observe
                the innate talents and then our Expertise takes over, they prune
                them, guide them, protect them from the weeds, i.e.,
                distractions, so that slowly and gradually they participate and
                win, they become more devoted and sincere. Every step takes them
                closer to Perfection.
              </p>
            </Container>
          </Box>
        </div>

        <div className="gradient-card-section ">
          <div className=" gradient-one">
            <Box sx={{ paddingBlock: 6 }}>
              <div className="gradient-card">
                <div className="text-content">
                  <p>
                    Role of <b>&lsquo;Individual Attention&rsquo;</b> Even in
                    Academics, we at Emmanuel have developed a very varied
                    system of Imparting Education. First, we introduce a topic
                    and observe the reaction of the children, because we have
                    two teachers in a class, we gradually observe the Body
                    language and Inertia of the child, and accordingly, we
                    handle them. Not to forget Einstein, &lsquo;The Great
                    Mathematician&rsquo; he was not interested in studying all
                    the subjects in school, so he left the school to pursue his
                    driving force.
                  </p>
                </div>
                <div className="image-container">
                  <img
                    src={grad_img1}
                    alt="Student activity image"
                    className="w100"
                  />
                </div>
              </div>
            </Box>
          </div>

          <div className=" gradient-two">
            <Box sx={{ paddingBlock: 6 }}>
              <div className="gradient-card">
                <div className="image-container">
                  <img
                    src={grad_img2}
                    alt="Student activity image"
                    className="w100"
                  />
                </div>
                <div className="text-content">
                  <p>
                    Today Emmanuel stands as An Oak Tree, with its numerous
                    branches across the Globe, it is only possible with
                    Remarkable and continuous contribution in the field of the
                    overall development of the child. Moreover, Emmanuel
                    Talwandi has a very rich legacy, its old students are doing
                    wonderfully well in many spheres of life.
                  </p>
                  <p>
                    To name a few…..Major Vibhor Joshi, Shellef George, and many
                    more.
                  </p>
                  <p>
                    Always remember each child has the potential to reach the
                    sky, only what is needed is a proper mold (i.e) school,
                    nurtured by experienced hands (teachers) and protected by
                    discipline to be finally laden with fruits of Humanity,
                    Goodness, and Humility.
                  </p>
                  <p>
                    We Wish and Pray, Let our Efforts at Emmanuel continue to
                    receive God&rsquo;s Blessing.
                  </p>
                </div>
              </div>
            </Box>
          </div>
        </div>
      </Base>
    </>
  );
};

export default IndividualAttention;

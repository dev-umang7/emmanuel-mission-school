import React from "react";
import "./SportsGames.scss";
import { PageTitle } from "../../../components/ui";
import { Base } from "../../../Templates";
import Container from "@mui/material/Container";
import { Box, Grid } from "@mui/material";
import { Ach1, Ach2, Ach3, Ach4, Ach5, Ach6, Athe, SP1, SP2, SP3 } from "../../../assets";

const SportsGames = () => {
  return (
    <>
      <Base>
        <div className="SportsGames">
          <PageTitle title={"SPORTS AND GAMES"} />
          <div className="sports-reveal-section flx jcc aic tac gradient-tb">
            <div className="container">
              <h3>“Sports Do Not Build Character. They Reveal It.”</h3>
              <p>
                One can achieve anything in life by being active mentally and
                physically. Sports help a child to be an achiever and the
                training starts right from the school.We at Emmanuel Mission
                School do emphasize and motivate children to walk towards
                perfection and thus they are trained by our professional
                coaches. Students learn several values from varied sports.
              </p>
            </div>
          </div>
        </div>

        <div className="sport-card-section">
          <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={0}>
              {/* First Column */}
              <Grid item xs={4} sm={4}>
                <Box
                  component="img"
                  src={SP3}
                  alt="Activity 1"
                  sx={{
                    width: "100%",
                    height: "100%",
                  }}
                />

              </Grid>

              {/* Second Column */}
              <Grid item xs={4} sm={4}>
                <Box
                  component="img"
                  src={SP2}
                  alt="Activity 2"
                  sx={{
                    width: "100%",
                    height: "100%",
                  }}
                />
              </Grid>
              {/* Third Column */}
              <Grid item xs={4} sm={4}>
                <Box
                  component="img"
                  src={SP1}
                  alt="Activity 3"
                  sx={{
                    width: "100%",
                    height: "100%",
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        </div>

        <div className="games-conducted-section">
          {/* <div className="container"> */}
          <Box sx={{ paddingBlock: 6 }}>
            <Container maxWidth="md">
              <div className="header flx jcc aic">
                <div className="title-box">GAMES CONDUCTED IN SCHOOL</div>
              </div>

              <div className="block-wrapper">
                <div className="game-block basketball top-box">
                  <h4>BASKETBALL</h4>
                  <p>
                    A non-contact sport played on a rectangular court is one of
                    the best sports practiced in Emmanuel Mission School.
                    Coaches of our school train students for high level
                    basketball competitions and we have won many trophies so far
                    with rigorous efforts. With embedded discipline in players,
                    our school aims to win state and national tournaments.
                  </p>
                </div>
                <div className="connector-line left"></div>
              </div>

              <div className="block-wrapper">
                <div className="game-block volleyball box1">
                  <h4>VOLLEYBALL</h4>
                  <p>
                    “No Serve, No Game.” Volleyball is a team sport played under
                    the professional guidance of coaches at Emmanuel Mission
                    School. Pupils are trained to work in a team and play with
                    complete dedication. They learn stress management and even
                    eye-hand coordination through this sport. Volleyball lessons
                    at our school are built with science and delivered with
                    passion.
                  </p>
                </div>
                <div className="connector-line right"></div>
              </div>

              <div className="block-wrapper">
                <div className="game-block badminton box2">
                  <h4>BADMINTON</h4>
                  <p>
                    A game of ethics which reflects true sportsmanship,
                    Badminton is one of the nation&rsquo;s top listed sports
                    which is played by millions of people every month. Emmanuel
                    Mission School has the best Badminton coaches who carry
                    forward the spirit of this royal sport to the students.
                    Players at Emmanuel Mission School are trained to play this
                    fun game with dedication, commitment and respect.
                  </p>
                </div>
                <div className="connector-line left"></div>
              </div>

              <div className="block-wrapper">
                <div className="game-block handball box1">
                  <h4>HANDBALL</h4>
                  <p>
                    A sport originated from countries like Scandinavia and
                    Germany, Handball has become a world-wide sport. Handball is
                    one such team sport in which 7 players of two teams pass a
                    ball and aim for the goal. An exciting sport played well in
                    Emmanuel Mission School under the guidance of a skilled
                    coach. Crude players of our school furnish themselves with
                    improvised reflexes and quick decision making while playing
                    this sport.
                  </p>
                </div>
                <div className="connector-line right"></div>
              </div>

              <div className="block-wrapper">
                <div className="game-block cricket box2">
                  <h4>CRICKET</h4>
                  <p>
                    One of the most played and watched sports, Cricket is also
                    called the first love sport of India. Cricket, a team sport,
                    gives an opportunity to students to learn many skills like
                    sportsmanship, teamship, aiming, and developing lifelong
                    love for sports and physical activities. While playing
                    Cricket under the coach&rsquo;s guidance, pupils at school
                    experience being resilient and consistent.
                  </p>
                </div>
                <div className="connector-line left"></div>
              </div>

              <div className="block-wrapper">
                <div className="game-block cricket box1">
                  <h4>KHO-KHO</h4>
                  <p>
                    A traditional Indian Sport, dated back to ancient Indian, is
                    played by two teams of 12 nominated players out of fifteen.
                    Pupils at Emmanuel Mission School try to professionalise
                    themselves with correct and proper guidance of their coach
                    in Kho Kho Sport. This sport helps to strengthen immunity
                    and improvise mental, physical and team skills of children.
                  </p>
                </div>
                <div className="connector-line right"></div>
              </div>

              <div className="block-wrapper">
                <div className="game-block cricket box2">
                  <h4>KABADDI</h4>
                  <p>
                    A game of strategy and strength, Kabaddi is a contact sport
                    of India known over the world. Players of Emmanuel under
                    guidance of their coach play safe, dodging injuries at
                    maximum. Traditional Kabaddi Sport is played in a circle on
                    a wide circular field outdoors. Radar of a game is on a
                    single player on offense. A strength building sport, Kabaddi
                    is one of the popular sports at Emmanuel Mission School.
                  </p>
                </div>
                <div className="connector-line left"></div>
              </div>

              <div className="block-wrapper">
                <div className="game-block cricket box1">
                  <h4>JUDO</h4>
                  <p>
                    A modern Japanese martial art, Judo is practiced in the best
                    CBSE school in Kota. The objective of this sport is to
                    master the opponent. Training with safety equipment, being
                    disciplined and respecting the game makes a player perfect.
                    A strict workout schedule is fixed for the Judo aspirants at
                    our school. Professional coaches at Emmanuel Mission School
                    aim for perfection for their students.
                  </p>
                </div>
                <div className="connector-line right"></div>
              </div>

              <div className="block-wrapper">
                <div className="game-block cricket bottom-box">
                  <h4>TABLE TENNIS</h4>
                  <p>
                    Fabulous and enjoyable indoor sport, Table Tennis is
                    practiced by our students with full efficiency and
                    determination. It is also known as “Ping-Pong” and
                    “Whiff-Whaff”. Alternate hitting in double rally is the
                    favorite part of this sport for our students. Headed by a
                    professional skilled coach, Table Tennis, a fun and frolic
                    activity is practised in the Games Zone of our school.
                  </p>
                </div>
              </div>
            </Container>
          </Box>
        </div>
        {/* </div> */}

        <div className="athetics-section">
          <Box sx={{ paddingBlock: 4 }}>
            <div className="container">
              <div className="flx jcc">
                <div className="athetics-content">
                  <h4>ATHLETIC EVENTS</h4>
                  <p>
                    Emmanuel&rsquo;s Athletic Events are fully inclusive, which
                    cover a collection of sport activities such as running,
                    jumping etc. All-year round, students wait for this event to
                    showcase their talent by playing indoor games as provided in
                    the school campus. Students of all classes participate in
                    the school&rsquo;s Athletic Events. Major athletic events
                    organised are:-
                  </p>
                </div>
              </div>

              <div className="races-timeline">
                <div className="race-box">100m Race</div>
                <div className="line"></div>
                <div className="race-box">400m Race</div>
                <div className="line"></div>
                <div className="race-box">Relay Race</div>
                <div className="line"></div>
                <div className="race-box">Cross-Country Race</div>
              </div>
            </div>
          </Box>

          <div className="athletics-image">
            <img
              src={Athe}
              alt="athletic-sports"
              className="w100"
            />
          </div>
        </div>

        <div className="sports-achievement-section">
          <div className="header flx jcc aic">
            <div className="title-box">SPORTS ACHIEVEMENTS</div>
          </div>
          <div className="achievement-card">
            <Container maxWidth="lg">
              <div className="flx flxgap jcc">
                <div className="achievement-image">
                  <img
                    src={Ach1}
                    alt="achievement"
                    className="w100"
                  />
                </div>
                <div className="achievement-image">
                  <img
                    src={Ach2}
                    alt="achievement"
                    className="w100"
                  />
                </div>
                <div className="achievement-image">
                  <img
                    src={Ach3}
                    alt="achievement"
                    className="w100"
                  />
                </div>
              </div>

              <div className="flx flxgap jcc">
                <div className="achievement-image">
                  <img
                    src={Ach4}
                    alt="achievement"
                    className="w100"
                  />
                </div>
                <div className="achievement-image">
                  <img
                    src={Ach5}
                    alt="achievement"
                    className="w100"
                  />
                </div>
                <div className="achievement-image">
                  <img
                    src={Ach6}
                    alt="achievement"
                    className="w100"
                  />
                </div>
              </div>
            </Container>
          </div>
        </div>

        <div className="flx jcc">
          <div className="bottom-content tac">
            <p>
              Passion of students to be a sportsperson makes them an athlete.
              Engaging them into academics and sports brings out positive,
              motivated and fit players. Players feel proud when they play for
              school. Our sports team participates in various intra-school and
              inter-school competitions. &lsquo;Never give up&rsquo; is their
              motto
            </p>
            <p>
              Emmanuel Mission School always aims for excellence and perfection.
            </p>
          </div>
        </div>
      </Base>
    </>
  );
};

export default SportsGames;

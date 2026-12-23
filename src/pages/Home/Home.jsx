import React, { useEffect, useState } from "react";
import { Base } from "../../Templates";
import "./Home.scss";
import Container from "@mui/material/Container";
import { Box, Grid, Stack } from "@mui/material";
import {
  AboutLOGOpng,
  blog_img,
  COR_BR,
  COR_TL,
  Ex_thumb,
  HM,
  IA,
  IE,
  INFRA_CANT,
  INFRA_CLASS,
  INFRA_COMP,
  INFRA_LAB,
  INFRA_LIB,
  INFRA_MED,
  INFRA_MUSIC,
  INFRA_PLAY,
  Insta,
  SC_INSTA,
  SC_YT,
  SG,
  SM_fb,
  SM_insta,
  SM_yt,
  FACEBOOK
} from "../../assets";
import {
  AcademicCard,
  BlogCard,
  ContactForm,
  ExploreCard,
  GalleryGrid,
  NoteBoard,
  SectionTitle,
  SocialMediaCard,
} from "../../components/ui";
import MarqueBar from "../../components/ui/MarqueBar/MarqueBar";
import Lightbox from "../../components/ui/Lightbox/Lightbox";
import SliderBox from "../../components/ui/SliderBox/SliderBox";
import { useDispatch, useSelector } from "react-redux";
import {
  EmFetchData,
  SelectEMhome,
  SelectNoteboard,
  SelectPosts,
} from "../../redux/EmSlice";

const CorImg = ({ src, css }) => {
  return (
    <>
      <div className="">
        <img src={src} alt="" className={` ${css}`} />
      </div>
    </>
  );
};

const AboutEM = () => {
  return (
    <section name="AboutEM" className="AboutEM posrel pb4 secp6">
      <Container maxWidth="lg">
        <Grid container spacing={1} alignItems={"center"}>
          <Grid item lg={6}>
            <div className="p4 pm2">
              <img src={AboutLOGOpng} alt="" className="w100" />
            </div>
          </Grid>
          <Grid item lg={6}>
            <div className="p4 pm2">
              <p className="fw600 txt_blue">
                Our commitment to tailored attention, interactive learning, and
                innovative education distinguishes us. With extensive coaching
                in sports, top-notch facilities like libraries and computer
                labs, and a focus on nurturing leadership, we empower students
                to excel in all aspects of their lives.
                <br />
                <br />
                Join us in embarking on a transformative journey of exploration,
                development, and success as we unlock the limitless potential
                within each student. Dive into our website to uncover the myriad
                opportunities awaiting you at&nbsp;Emmanuel Mission School.
              </p>
            </div>
          </Grid>
        </Grid>
      </Container>

      <CorImg src={COR_TL} css={"aboutcor posab t0l0 "} />
      <CorImg src={COR_BR} css={"aboutcor posab b0r0 "} />
    </section>
  );
};

const BeyondAcademics = () => {
  return (
    <section className="beyondAcademics bg-lblue secp6">
      <Container maxWidth="xl">
        <Stack alignItems={"center"}>
          <SectionTitle title={"BEYOND ACADEMICS"} />
        </Stack>

        <div className="spacer"></div>
        <div className="beyondAcademics_cards">
          <Grid container spacing={0}>
            <Grid item lg={3}>
              <div className="mtn10">
                <AcademicCard
                  url={"/academics/individual-attention"}
                  icon={IA}
                  title={"INDIVIDUAL ATTENTION"}
                  para={
                    "At our school, each student is provided with individualised attention, embodying our dedication to fostering a supportive and nurturing atmosphere aligned with our core values."
                  }
                />
              </div>
            </Grid>
            <Grid item lg={3}>
              <AcademicCard
                url={"/academics/innovation-education"}
                icon={IE}
                title={"INNOVATION IN EDUCATION"}
                para={
                  "The school strives to provide innovative educational experiences to all its students through methods such as visualization, flashcards, storytelling, and active participation."
                }
              />
            </Grid>
            <Grid item lg={3}>
              <AcademicCard
                url={"/academics/sports-games"}
                icon={SG}
                title={"SPORTS & GAMES"}
                para={
                  "The school provides comprehensive coaching and training in both outdoor and indoor games, delivered by experienced coaches, with the aim of fostering high levels of physical fitness and achievement among all students."
                }
              />
            </Grid>
            <Grid item lg={3}>
              <div className="mtn10">
                <AcademicCard
                  url={"/academics/hands-on-method"}
                  icon={HM}
                  title={"HANDS ON METHOD"}
                  para={
                    "The school's curriculum adheres to the guidelines set forth by the Board, ensuring a comprehensive educational experience that encompasses a diverse array of hands-on learning opportunities in academics, sports and cultural activities. This commitment underscores our dedication to providing students with a holistic and enriching educational journey."
                  }
                />
              </div>
            </Grid>
          </Grid>
        </div>
      </Container>
    </section>
  );
};

const Spotlight = () => {
  return (
    <section className="spotlight secp8">
      <div className="dn dmb">
        <Stack alignItems={"center"}>
          <SectionTitle title={"EMMANUEL’S SPOTLIGHT"} />
        </Stack>
      </div>
      <div className="spacer"></div>
      <Container maxWidth="xl">
        <GalleryGrid />
      </Container>
    </section>
  );
};

const Explore = () => {
  const ExploreData = [
    {
      url: "library",
      title: "LIBRARY",
      thumbnail: INFRA_LIB,
    },
    {
      url: "computer-lab",
      title: "COMPUTER LAB",
      thumbnail: INFRA_COMP,
    },
    {
      url: "laboratories",
      title: "LABORATORIES",
      thumbnail: INFRA_LAB,
    },
    {
      url: "playgrounds",
      title: "PLAYGROUNDS",
      thumbnail: INFRA_PLAY,
    },
    {
      url: "classrooms",
      title: "CLASSROOMS",
      thumbnail: INFRA_CLASS,
    },
    {
      url: "medical_room",
      title: "MEDICAL FACILITES",
      thumbnail: INFRA_MED,
    },
    {
      url: "music-room",
      title: "MUSIC ROOMS",
      thumbnail: INFRA_MUSIC,
    },
    {
      url: "canteen",
      title: "CANTEEN",
      thumbnail: INFRA_CANT,
    },
  ];

  return (
    <section className="explore bg-lblue secp6">
      <Stack alignItems={"center"}>
        <SectionTitle title={"EXPLORE"} />
      </Stack>

      <div className="spacer"></div>

      <Container maxWidth="xl">
        <Grid container spacing={0}>
          {ExploreData.map((item) => (
            <Grid item lg={3}>
              <ExploreCard
                url={item.url}
                thumbnail={item.thumbnail}
                title={item.title}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  );
};

const NoticeBoard = () => {
  const noteBoard = useSelector(SelectNoteboard);
  // const [noteboardEvent, setnoteboardEvent] = useState({
  //   event: {
  //     date: noteBoard[0].meta.event_date[0] || '',
  //     title: noteBoard[0].meta.event_title[0] || '',
  //     description: noteBoard[0].meta.event_description[0] || '',
  //   },
  //   circular: {
  //     date: noteBoard[1].meta.event_date[0] || '',
  //     title: noteBoard[1].meta.event_title[0] || '',
  //     description: noteBoard[1].meta.event_description[0] || '',
  //   },
  // });

  // Just focus on one thing you will win
  // but if you delay it will pain you

  console.log("noteBoard", noteBoard);

  const fetchit = async () => {
    try {
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/noteboard"
      );
      let data = await fetchNew.json();

      setTextcontent(data[1].content.rendered);

      console.log("DATA", data[1].content.rendered);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchit();
  }, []);

  return (
    <section className="noticeboard secp8">
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid item lg={4} width={"100%"}>
            {/* <div dangerouslySetInnerHTML={{ __html: textcontent }}></div> */}
            <NoteBoard
              noteboard={"EVENTS"}
              date={noteBoard[0] && noteBoard[0].event_date}
              title={noteBoard[0] && noteBoard[0].event_title}
              para={noteBoard[0] && noteBoard[0].event_description}
            />
          </Grid>
          <Grid item lg={4} width={"100%"}>
            <NoteBoard
              noteboard={"CIRCULAR"}
              date={noteBoard[1] && noteBoard[1].event_date}
              title={noteBoard[1] && noteBoard[1].event_title}
              para={noteBoard[1] && noteBoard[1].event_description}
            />
          </Grid>
          <Grid item lg={4} width={"100%"}>
            <NoteBoard
              noteboard={"ACTIVITY"}
              date={noteBoard[2] && noteBoard[2].event_date}
              title={noteBoard[2] && noteBoard[2].event_title}
              para={noteBoard[2] && noteBoard[2].event_description}
            />
          </Grid>
        </Grid>
      </Container>
    </section>
  );
};

const SoMedia = () => {
  return (
    <section className="socialmedia bg-lblue secp8">
      <Stack alignItems={"center"}>
        <SectionTitle title={"SOCIAL MEDIA"} />
      </Stack>
      <div className="spacer"></div>
      <Container maxWidth="xl">
        <Grid container spacing={2}>
          <Grid item lg={4}>
            <div className="mtn10">
              <SocialMediaCard
                url={
                  "https://www.facebook.com/share/1BYntKNSbF/?mibextid=LQQJ4d"
                }
                icon={SM_fb}
                screenshot={FACEBOOK}
              />
            </div>
          </Grid>
          <Grid item lg={4}>
            <SocialMediaCard
              url={
                "https://youtube.com/@emmanuelmissionschooltalwa7985?si=_KBN1Ek0yf7-44Fu"
              }
              icon={SM_yt}
              screenshot={SC_YT}
            />
          </Grid>
          <Grid item lg={4}>
            <div className="mtn10">
              <SocialMediaCard
                url={
                  "https://www.instagram.com/emmanuelmissionschool_kota?igsh=eGVzNHpoMm50ZDQ4"
                }
                icon={SM_insta}
                screenshot={SC_INSTA}
              />
            </div>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
};

const SchoolBlogs = () => {
  const [posts, setPosts] = useState([]);

  const fetchit = async () => {
    try {
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/posts?_embed"
      );
      let allPosts = await fetchNew.json();

      let dataFormat = await allPosts.map((item, i) => {
        console.log("featured image", item._embedded["wp:featuredmedia"]);

        return {
          postID: item.id,
          title: item.title.rendered,
          thumbnail: item._embedded["wp:featuredmedia"]?.[0]?.source_url,
        };
      });

      console.log("allPosts", allPosts);
      setPosts(dataFormat);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchit();
  }, []);

  console.log("posts", posts);

  return (
    <section className="Schoolblogs secp8">
      <Stack alignItems={"center"}>
        <SectionTitle title={"SCHOOL BLOGS"} />
      </Stack>
      <div className="spacer"></div>
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {posts.slice(0, 3).map((post) => (
            <Grid item lg={4}>
              <BlogCard
                goto={post.postID}
                img={post.thumbnail}
                title={post.title}
                rest={"blog_desc"}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  );
};

const SchoolForm = () => {
  return (
    <section className="schoolform bg-nblue wht secp6">
      <Stack alignItems={"center"}>
        <SectionTitle title={"CONNECT WITH US"} rest={"contacttitle"} />

        <div className="p2">
          <h4>Please fill in the details below and we will contact you soon</h4>
        </div>
      </Stack>
      {/* <div className="spacer"></div> */}
      <Container maxWidth="xl">
        <Grid container spacing={0} alignItems={"center"}>
          <Grid lg={6}>
            <Box sx={{ paddingInline: { lg: 12, sm: 4 } }}>
              <div className="p2">
                <h2 className="qoute">“Learning never exhausts the Mind”</h2>
                <Box sx={{ textAlign: "right", paddingRight: 2 }}>
                  <h3>~ Leonardo Da Vinci</h3>
                </Box>
              </div>
            </Box>
          </Grid>
          <Grid lg={6}>
            <div className="p2 pm0">
              <ContactForm />
            </div>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
};

const Home = () => {
  const dispatch = useDispatch();

  const [marqueetext, setMarqueetext] = useState("");

  const fetchMarquee = async () => {
    try {
      // Step 1: Fetch the main API
      let fetchNew = await fetch(
        "https://ebe.emmanuelmissionschool.org/index.php/wp-json/wp/v2/marquee-bar?_embed"
      );

      let allMarquee = await fetchNew.json();
      setMarqueetext(allMarquee[0].acf.marquee);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    dispatch(EmFetchData());
    fetchMarquee();
  }, []);

  return (
    <>
      <Base>
        <SliderBox />
        <MarqueBar
          // text={
          //   "(Special Assembly), 20th July - Class Activity, 13th July - Workshop For Girls, 6th July - Investiture Ceremony, School Re"
          // }

          text={marqueetext}
        />
        <AboutEM />
        <BeyondAcademics />
        <Spotlight />
        <Explore />
        <NoticeBoard />
        <SoMedia />
        <SchoolBlogs />
        <SchoolForm />
      </Base>
    </>
  );
};

export default Home;

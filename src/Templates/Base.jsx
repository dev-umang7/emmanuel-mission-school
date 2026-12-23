import React from "react";
import {
  Btn,
  Footer,
  LogoBar,
  Motobar,
  NavBar,
  WelcomeBar,
} from "../components/ui";
import { Testbar } from "./Testbar";
import { AppRoutes } from "../routes/AppRouter";
import { Outlet } from "react-router-dom";
import { DrawerEM } from "../components/ui/Drawer/DrawerEM";
import { FULL_SCHOOL, HAMMENU } from "../assets";

const Applinks = [
  // {
  //   title: "Home",
  //   url: "/",
  //   children: [],
  // },
  {
    title: "About",
    url: "/about",
    children: [
      {
        title: "Chairman's Vision",
        url: "/chairman",
      },
      {
        title: "President & CEO Message",
        url: "/presidentCEO",
      },
      {
        title: "Why Us?",
        url: "/why-us",
      },
      {
        title: "Our Achievements",
        url: "/achievements",
      },

      {
        title: "Admissions & Branches",
        url: "/admissions",
      },
      {
        title: "Infrastructure",
        url: "/infrastructure",
      },
      {
        title: "Our Team",
        url: "/our-team",
      },
    ],
  },

  {
    title: "Academics",
    url: "/academics",
    children: [
      {
        title: "Individual Attention",
        url: "/individual-attention",
      },
      {
        title: "Hands On Method",
        url: "/hands-on-method",
      },
      {
        title: "Sports Games",
        url: "/sports-games",
      },
      {
        title: "Innovation Education",
        url: "/innovation-education",
      },
    ],
  },
  {
    title: "Little Champs",
    url: "/little-champs",
    children: [],
  },
  {
    title: "E-Calender",
    url: "/e-calender",
    children: [],
  },
  {
    title: "Gallery",
    url: "/photo-gallery",
    children: [],
  },
  {
    title: "Blogs",
    url: "/blogs",
    children: [],
  },

  {
    title: "Mandatory Public Disclouser",
    url: "/mdp",
    children: [],
  },
];

const Base = ({ children }) => {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  return (
    <div className="posrel">
      {/* <Testbar /> */}
      <LogoBar />
      <Motobar />
      <WelcomeBar />
      <NavBar links={Applinks} />

      {children}

      <div className="fullschool w100 posrel z-100">
        <img src={FULL_SCHOOL} alt="" className="w100 mbn1" />
      </div>
      <Footer />
      <DrawerEM open={open} toggle={toggleDrawer} />

      {/* <button className="mobmenu" onClick={toggleDrawer(true)}>
        @
      </button> */}

      {/* <Btn rest={"mobhammenu "} click={toggleDrawer(true)}></Btn> */}

      <div className="mobhammenu dn mdb" onClick={toggleDrawer(true)}>
        <img src={HAMMENU} alt="" className="w40 mobmenuicon" />
      </div>
    </div>
  );
};

export default Base;

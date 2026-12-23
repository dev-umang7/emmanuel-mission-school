import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
  Routes,
} from "react-router-dom";
import App from "../App";
import {
  About,
  Academics,
  Achievements,
  Admissions,
  Blogs,
  Chairman,
  ECalender,
  HandsOnMethod,
  IndividualAttention,
  Infrastructure,
  InnovationEdu,
  LittleChamps,
  Mdp,
  PhotoGallery,
  PresidentCEO,
  Results,
  SingleBlog,
  SportsGames,
  TC,
  Test,
  VideoGallery,
  WhyUs,
} from "../pages";
import { AasthaTest } from "../pages/AasthaTest/AasthaTest";
import OurTeams from "../pages/About/OurTeams/OurTeams";

export const ApplinksRoutes = [
  {
    title: "Home",
    url: "/",
    children: [],
  },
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

      // **********************
      // {
      //   title: "Achievements",
      //   url: "/achievements",
      // },
      // {
      //   title: "Admissions",
      //   url: "/admissions",
      // },
      // {
      //   title: "Chairman",
      //   url: "/chairman",
      // },
      // {
      //   title: "PresidentCEO",
      //   url: "/presidentCEO",
      // },
      // {
      //   title: "Infrastructure",
      //   url: "/infrastructure",
      // },
      // {
      //   title: "why-us",
      //   url: "/why-us",
      // },
      // *********
    ],
  },
  {
    title: "Academics",
    url: "/academics",
    children: [],
  },
  {
    title: "Blogs",
    url: "/blogs",
    children: [],
  },
  {
    title: "Photo Gallery",
    url: "/photo-gallery",
    children: [],
  },
  {
    title: "Mandatory Public Disclouser",
    url: "/mdp",
    children: [],
  },
  {
    title: "E-Calender",
    url: "/e-calender",
    children: [],
  },
  {
    title: "Little Champs",
    url: "/little-champs",
    children: [],
  },
];

export const AppRoutes = [
  {
    name: "Home",
    path: "",
    element: <App />,
    children: [],
  },
  {
    name: "About",
    path: "/about",
    element: "",
    children: [
      {
        name: "About",
        path: "",
        element: <About />,
        children: [],
      },
      {
        name: "Chairman’s Vision",
        path: "chairman",
        element: <Chairman />,
        children: [],
      },
      {
        name: "President & CEO Message",
        path: "presidentCEO",
        element: <PresidentCEO />,
        children: [],
      },
      {
        name: "Why Us?",
        path: "why-us",
        element: <WhyUs />,
        children: [],
      },
      {
        name: "Our Achievements",
        path: "achievements",
        element: <Achievements />,
        children: [],
      },
      {
        name: "Our Teams",
        path: "our-team",
        element: <OurTeams />,
        children: [],
      },
      {
        name: "Infrastructure",
        path: "infrastructure",
        element: <Infrastructure />,
        children: [],
      },
      {
        name: "Admissions & Branches",
        path: "admissions",
        element: <Admissions />,
        children: [],
      },
    ],
  },
  {
    name: "Academics",
    path: "/academics",
    element: "",
    children: [
      {
        name: "Academics",
        path: "",
        element: <Academics />,
        children: [],
      },
      {
        name: "Individual Attention",
        path: "individual-attention",
        element: <IndividualAttention/>,
        children: [],
      },
      {
        name: "Hands On Method",
        path: "hands-on-method",
        element: <HandsOnMethod/>,
        children: [],
      },
      {
        name: "Sports-Games",
        path: "sports-games",
        element: <SportsGames/>,
        children: [],
      },
      {
        name: "Innovation Education",
        path: "innovation-education",
        element: <InnovationEdu/>,
        children: [],
      },
    ],
  },
  {
    name: "Blogs",
    path: "/blogs",
    element: "",
    children: [
      {
        // index: true,
        name: "Blogs",
        path: "",
        element: <Blogs />,
        children: [],
      },
      {
        name: "Blogs",
        path: ":id",
        element: <SingleBlog />,
        children: [],
      },
    ],
  },
  {
    name: "Photo Gallery",
    path: "/photo-gallery",
    element: <PhotoGallery />,
    children: [],
  },
  {
    name: "Video Gallery",
    path: "/video-gallery",
    element: <VideoGallery />,
    children: [],
  },
  {
    name: "Mandatory Public Disclouser",
    path: "/mdp",
    element: <Mdp />,
    children: [],
  },
  {
    name: "TC",
    path: "/tc",
    element: <TC />,
    children: [],
  },
  {
    name: "Result",
    path: "/result",
    element: <Results />,
    children: [],
  },
  {
    name: "E-Calender",
    path: "/e-calender",
    element: <ECalender />,
    children: [],
  },
  {
    name: "Little Champs",
    path: "/little-champs",
    element: <LittleChamps />,
    children: [],
  },
  {
    name: "Test",
    path: "/test",
    element: <Test />,
    children: [],
  },
  {
    name: "aasthatest",
    path: "/aasthatest",
    element: <AasthaTest />,
    children: [],
  },
];

export const AppRouter = createBrowserRouter(AppRoutes);

// export const NestRoutes = createRoutesFromElements(
//   <Route path="/">
//     <Route path="" element={<App />} />
//     <Route path="about">
//       <Route index path="" element={<About />} />
//       <Route path="achievements" element={<Achievements />} />
//       <Route path="admissions" element={<Admissions />} />
//       <Route path="chairman" element={<Chairman />} />
//       <Route path="infrastructure" element={<Infrastructure />} />
//       <Route path="presidentCEO" element={<PresidentCEO />} />
//       <Route path="whyus" element={<WhyUs />} />
//     </Route>
//     <Route path="academics" element={<Academics />} />
//     <Route path="blogs" element={<Blogs />} />
//     <Route path="e-calender" element={<ECalender />} />
//     <Route path="photo-gallery" element={<PhotoGallery />} />
//     <Route path="video-gallery" element={<VideoGallery />} />
//     <Route path="tc" element={<TC />} />
//     <Route path="results" element={<Results />} />
//     <Route path="littlechamps" element={<LittleChamps />} />
//     <Route path="mdp" element={<Mdp />} />
//     <Route path="test" element={<Test />} />
//   </Route>
// );

// export const RouteApp = [
//   {
//     path: "/",
//     tabName: "Home",
//     tabIcon: "",
//     children: [
//       {
//         title: "Emmanuel",
//         icon: "",
//         path: "",
//         index: true,
//         element: <App />,
//       },
//     ],
//   },
//   {
//     path: "dashboard",
//     tabName: "Dashboard",
//     tabIcon: "",
//     children: [
//       {
//         title: "Overview",
//         icon: "",
//         path: "",
//         index: true,
//         element: <Dashboard />,
//       },
//     ],
//   },
//   {
//     path: "events",
//     tabName: "Events",
//     tabIcon: "",
//     children: [
//       {
//         title: "All Events",
//         icon: "",
//         path: "",
//         index: true,
//         element: <Events />,
//       },
//       {
//         title: "Add Event",
//         icon: "",
//         path: "add-event",
//         index: "",
//         element: <AddEvent />,
//       },
//     ],
//   },
//   {
//     path: "media",
//     tabName: "Media",
//     tabIcon: "",
//     children: [
//       {
//         title: "Gallery",
//         icon: "",
//         path: "",
//         index: true,
//         element: <Gallery />,
//       },
//       {
//         title: "Thumbnails",
//         icon: "",
//         path: "thumbnails",
//         index: "",
//         element: <Thumbnails />,
//       },
//       {
//         title: "Posters",
//         icon: "",
//         path: "posters",
//         index: "",
//         element: <Posters />,
//       },
//       {
//         title: "Add Media",
//         icon: "",
//         path: "addmedia",
//         index: "",
//         element: <AddMedia />,
//       },
//     ],
//   },

//   {
//     path: "test",
//     tabName: "Test",
//     tabIcon: "",
//     children: [
//       {
//         title: "Test",
//         icon: "",
//         path: "",
//         index: true,
//         element: <Test />,
//       },
//     ],
//   },
// ];

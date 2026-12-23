import classroom from "../assets/home/class.webp";
import globe from "../assets/home/globe.webp";
import lab from "../assets/home/lab.webp";
import sprint from "../assets/home/sprint.webp";
import books from "../assets/home/books.webp";
import canteen from "../assets/site/canteen.webp";
import chemistry from "../assets/site/chemistry.webp";
import computerLab from "../assets/site/computer-lab.webp";
import computers from "../assets/site/computers.webp";
import laboratory from "../assets/site/laboratory.webp";
import medical from "../assets/site/medical.webp";
import music from "../assets/site/music.webp";
import smartClass from "../assets/site/smart-class.webp";

// Stops on the campus walk. The ids are linked to from the home page.
export const PLACES = [
  {
    id: "library",
    title: "Library",
    line: "Air-conditioned, well furnished, and stocked with far more than textbooks.",
    photos: [
      { src: globe, alt: "A student in the library beside a globe and encyclopaedias" },
      { src: books, alt: "A student taking notes at a book display" },
    ],
    facts: ["Books and magazines", "Newspapers", "Manuscripts", "Picture albums"],
    body: (
      <p>
        The library makes it easy for students to reach extended knowledge, keep up with the world
        and read what interests them. It encourages them to make full use of what they learn.
      </p>
    ),
  },
  {
    id: "computer-lab",
    title: "Computer labs",
    line: "Two labs, one each for the junior and senior wings, with a computer for every child.",
    photos: [
      { src: computers, alt: "A teacher helping students in the computer lab" },
      { src: computerLab, alt: "Rows of students working at computers" },
    ],
    facts: ["40 computers in each lab", "Projectors and PA system", "20 Mbps internet"],
    body: (
      <>
        <p>
          The senior lab is laid out in a U and the junior lab in a square, so teachers can see
          every screen. Even our pre-primary children come here, to meet words through
          presentations and learning software.
        </p>
        <p>
          Students learn Python, VB, SQL, Photoshop, Q-BASIC, Scratch and MS Office, along with
          internet and networking skills.
        </p>
      </>
    ),
  },
  {
    id: "laboratories",
    title: "Science laboratories",
    line: "Chemistry, biology and physics each have a lab of their own.",
    photos: [
      { src: lab, alt: "Students gathered around a teacher and a microscope" },
      { src: laboratory, alt: "Two students measuring a solution" },
      { src: chemistry, alt: "A student in a lab coat studying a flask" },
    ],
    facts: ["Experienced lab staff", "Hands-on practicals", "Matched to the syllabus"],
    body: (
      <>
        <p>
          <strong>Chemistry.</strong> Electronic weighing machines, Bunsen burners and a wide range
          of reagents, for watching reactions happen rather than reading about them.
        </p>
        <p>
          <strong>Biology.</strong> Light microscopes with permanent slides, anatomical models
          including the human skull and respiratory system, and all the glassware an experiment
          needs.
        </p>
        <p>
          <strong>Physics.</strong> Apparatus to measure dimensions, viscosity, pressure,
          frequency, resistance and voltage, updated regularly to match the current syllabus.
        </p>
      </>
    ),
  },
  {
    id: "playgrounds",
    title: "Playgrounds",
    line: "Wide, open and well equipped, because children learn as they play.",
    photos: [{ src: sprint, alt: "Boys sprinting across the school lawn" }],
    facts: ["Outdoor play", "Group games", "Athletics"],
    body: (
      <p>
        Outdoor play keeps students healthy, and it also builds social skills, coordination,
        creativity and self-confidence. Unstructured play helps children become effective learners
        and leaders.
      </p>
    ),
  },
  {
    id: "classrooms",
    title: "Classrooms",
    line: "Fully air-conditioned, with digital teaching built in.",
    photos: [
      { src: classroom, alt: "A student writing at a desk in a full classroom" },
      { src: smartClass, alt: "Young students watching a lesson on a smart board" },
    ],
    facts: ["Air-conditioned", "Smart boards", "Well furnished"],
    body: (
      <p>
        Kota’s summers are hard. Climate-controlled classrooms keep students fresh, active and
        focused, so lessons go on without disruption in extreme weather.
      </p>
    ),
  },
  {
    id: "music-room",
    title: "Music room",
    line: "Space for an orchestra, a choir, and anyone trying an instrument for the first time.",
    photos: [{ src: music, alt: "Students playing drums for their class" }],
    facts: ["Instruments and sound system", "Composition software", "Qualified teachers"],
    body: (
      <p>
        Students explore their musical talent with expert guidance. The room is connected to the
        internet for streaming music and instructional videos.
      </p>
    ),
  },
  {
    id: "medical_room",
    title: "Medical room",
    line: "Trained staff on hand, and a full check-up for students every year.",
    photos: [{ src: medical, alt: "Beds and equipment in the school’s medical room" }],
    facts: ["First aid", "Annual medical camp", "Regularly sanitised"],
    body: (
      <p>
        Minor injuries are treated immediately on the premises. At the annual medical camp,
        physicians and specialists check each student’s general health, vision, hearing and teeth.
      </p>
    ),
  },
  {
    id: "canteen",
    title: "Canteen",
    line: "Fresh food made on site and checked by senior staff, from 9 am to 2 pm.",
    photos: [{ src: canteen, alt: "A student at the canteen counter" }],
    facts: ["RO and UV purified water", "CCTV", "Fire extinguishers"],
    body: (
      <p>
        Snacks, juices, fruit and a chaat counter, at prices students can afford. It also helps
        children of working parents who couldn’t have breakfast at home.
      </p>
    ),
  },
];

// From the infrastructure sheet the school publishes under public disclosure.
export const CAMPUS_FIGURES = [
  { value: "6,984", label: "square metres of campus" },
  { value: "52", label: "classrooms" },
  { value: "7", label: "laboratories, including computer labs" },
];

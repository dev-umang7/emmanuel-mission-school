import { FEES_PDF } from "./fees";

const drive = (id) => `https://drive.google.com/file/d/${id}/view`;
const upload = (name) =>
  `https://ebe.emmanuelmissionschool.org/wp-content/uploads/2026/05/${name}.pdf`;

export const CALENDAR_PDF = drive("18XO7JPSvg20wPi4lwVEOVvbfj8aBQO8-");
export const RESULT_PDF = drive("1IuAHIoPmpa3oEhnaHMRuPWPSijK46_BK");

// Shown when the CMS list of disclosure documents can't be loaded.
export const DOCUMENTS = [
  {
    title: "Affiliation and registration",
    files: [
      { title: "Mandatory disclosure", url: drive("1vkyoKGCthW_fPs6Ak7Wjw3Mdp4iFTDit") },
      { title: "Affiliation letter", url: drive("1mZxpSOvGopxaYniA5ZDUb4fL3TfjdAf1") },
      { title: "Society registration", url: drive("1zKXOUi96SVmc0V9siwK1sIwtl8luT1hK") },
      { title: "No objection certificate, Government of Rajasthan", url: drive("1yBrp1whWdAv89aof3mEf66GLSHa8peOF") },
      { title: "Recognition certificate under the RTE Act", url: drive("1CW8B-NH53UG8H3c7TTn64mJjHG9d4g5E") },
      { title: "DEO certificate", url: drive("1TGzCRZASSoT1Mt6KU5cF7ShpBtmYAttD") },
    ],
  },
  {
    title: "Safety and health",
    files: [
      { title: "Building safety certificate", url: drive("1-9GXt72wUmiZz5UctSZ1yoLWoc0XpR9a") },
      { title: "Fire safety certificate", url: drive("1SKYPhh57hAVpZcpdqo7XooN1RHnTMGNq") },
      { title: "Water, health and sanitation certificate", url: drive("17Y0rqw7SCta2egkF6nKTMjgHIbCpDorY") },
    ],
  },
  {
    title: "Fees, results and students",
    files: [
      { title: "Fee structure 2026-27", url: FEES_PDF },
      { title: "Board results, 2020-21 to 2022-23", url: RESULT_PDF },
      { title: "Student details", url: drive("16Dgb6dJLBdFAhkirIuM5pbyRNKW62x_Z") },
      { title: "Book list 2023-24", url: drive("1Ft214N2RqbtQnKmetaGL5S_16PtPAZT-") },
      { title: "Calendar 2023-24", url: CALENDAR_PDF },
      { title: "Annual report", url: drive("1KT1O2BhBnELdoFgr0zQdJTBEWc0T0Rj_") },
    ],
  },
  {
    title: "Staff and committees",
    files: [
      { title: "Teaching staff 2026-27", url: upload("STAFF-TEACHING-EDITED") },
      { title: "Post-graduate teachers (PGT)", url: upload("PGT") },
      { title: "Trained graduate teachers (TGT)", url: upload("TGT") },
      { title: "Primary and nursery teachers (PRT and NTT)", url: upload("PRT-AND-NTT") },
      { title: "School managing committee", url: drive("1MZ3_nRqlU_xkb6Cow8e1Z5pAxMjGA0Vr") },
      { title: "Parents’ and teachers’ association", url: drive("1wPOpj8ITmGZGlftu9fKnC-0uzRzjyf8B") },
    ],
  },
  {
    title: "Infrastructure",
    files: [{ title: "School infrastructure 2026", url: upload("9-SCHOOL-INFRASTRUCTURE") }],
  },
];

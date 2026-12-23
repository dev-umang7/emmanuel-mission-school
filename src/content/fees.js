export const FEES_PDF =
  "https://ebe.emmanuelmissionschool.org/wp-content/uploads/2026/05/EMS-Fee-Structure-2026-27.pdf";

// Session 2026-27, from the signed fee structure above: class, one-time
// registration fee, and fee per quarter, in rupees.
export const FEES = [
  ["PG 1", 2500, 8600],
  ["PG 2", 2500, 9000],
  ["LKG", 2500, 9275],
  ["HKG", 2500, 9675],
  ["Class I", 2500, 10475],
  ["Class II", 2500, 10925],
  ["Class III", 2500, 11875],
  ["Class IV", 2500, 12300],
  ["Class V", 2500, 12700],
  ["Class VI", 2500, 12825],
  ["Class VII", 2500, 13250],
  ["Class VIII", 2500, 13425],
  ["Class IX", 4000, 13600],
  ["Class X", 4000, 13850],
  ["Class XI", 4000, 9500],
  ["Class XII", 0, 9500],
].map(([name, registration, quarter]) => ({
  name,
  registration,
  quarter,
  returning: quarter * 4,
  joining: quarter * 4 + registration,
}));

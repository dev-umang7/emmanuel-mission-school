import Letter from "../../../components/site/Letter";
import Page from "../../../components/site/Page";
import chairman from "../../../assets/site/chairman.webp";

const AWARDS = [
  "Padma Shri (2001)",
  "Mother Teresa Memorial National Award for Social Justice",
  "Mahatma Gandhi Award",
  "Faith Award",
  "Visionary 2002 Award",
  "Good Samaritan Award",
  "Joshua 1:8 Award of Excellence",
];

const Chairman = () => (
  <Page
    title="Chairman’s vision"
    lede="“Education is one of the greatest gifts you can give your child. Emmanuel Education will help you discover your child’s greatest gifts.”"
    sky="dawn"
  >
    <Letter
      img={chairman}
      name="Late Archbishop Dr. M. A. Thomas"
      facts={[
        "Founder Chairman, Emmanuel School Society",
        "14 October 1936 – 4 December 2010",
        "“A man of compassion”",
      ]}
    >
      <p>Dear parents and guardians, Emmanuel greetings!</p>
      <p>
        We are blessed to have the opportunity to serve you by looking after the physical fitness,
        mental growth, alertness, emotional sensitivity and spiritual awakening of your dear child.
      </p>
      <h2>One school, in 1967</h2>
      <p>
        Formal education was not something that Dr. M. A. Thomas took to easily as a child. His
        father, a poor man, understood the importance of a solid foundation of learning and insisted
        that he continue to study. In time his grades improved, and so did his appreciation for the
        education he received. He held on to the knowledge that “the fear of the Lord is the
        beginning of wisdom”, the principle that guided him along a very exciting pathway in life.
      </p>
      <p>
        Believing in a God-given vision, he opened the first Emmanuel Mission School in 1967. From
        that small beginning, by the grace of God, we have been able to establish many more Emmanuel
        Mission Schools in various parts of our great nation.
      </p>
      <h2>Beyond academic excellence</h2>
      <p>
        He considered it a profound privilege to take part in the development of our nation’s
        children, and wanted to see students at Emmanuel grow beyond academic excellence. Emmanuel
        Mission Schools also focus on the spiritual and physical growth of each child, developing
        leaders for tomorrow by teaching them to serve their families, communities and nation in the
        spirit of love.
      </p>
      <p>
        It is our desire to instil in your ward an urge for a continuous quest for love, beauty,
        truth, faith, knowledge and justice in everyday life. This noble aim cannot be achieved
        without your co-operation, and we value your input as a parent or guardian. To have a better
        future we need to educate the children of today.
      </p>
      <p>
        We assure you that we will provide the excellence in education that you are searching for.
        Thank you for choosing Emmanuel.
      </p>
      <p>
        Emmanuel means “God with us”. May God Almighty bless India and all its citizens.
        <br />
        No child goes unschooled.
      </p>
      <h2>Awards he received</h2>
      <ul>
        {AWARDS.map((award) => (
          <li key={award}>{award}</li>
        ))}
      </ul>
    </Letter>
  </Page>
);

export default Chairman;

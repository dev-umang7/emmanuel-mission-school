import Letter from "../../../components/site/Letter";
import Page from "../../../components/site/Page";
import president from "../../../assets/site/president.webp";

const PresidentCEO = () => (
  <Page
    title="President & CEO’s message"
    lede="“It is not sufficient for us to be merely winners. Be a champion!”"
    sky="dawn"
  >
    <Letter
      img={president}
      name="Bishop Dr. Samuel A. Thomas"
      facts={["President & CEO, Emmanuel School Society", "H.O. Kota, Rajasthan 324002"]}
    >
      <p>Dear parent or carer, Emmanuel greetings!</p>
      <p>
        We are blessed to have the opportunity to serve you by looking after the physical fitness,
        mental growth, alertness, emotional sensitivity and spiritual awakening of your dear child.
      </p>
      <p>
        It is my pleasure to welcome you to Emmanuel Mission Schools. For over 40 years Emmanuel has
        had the privilege to train many young boys and girls. Teaching is a noble profession and
        calls for the qualities of head and heart, and we have a vision to give our students the best
        set of capabilities. Children are our heritage from God. They are precious and priceless.
      </p>
      <h2>Co-operation, not competition</h2>
      <p>
        Children are as arrows in the hands of God Almighty. We at Emmanuel gather them, sharpen them
        and launch them to make a difference in the world. We believe that education requires
        co-operation, not competition. Learning each day with peers who see the world through
        different eyes prepares our students to think about the future that will grow from their
        actions today.
      </p>
      <p>
        We believe in training a child in the way they should go, so that when they are old they will
        not turn from it. We develop students into leaders who will positively influence lives
        locally, nationally and globally, with programmes that build personality, tolerance, and a
        strong sense of social and environmental responsibility.
      </p>
      <h2>Working with parents</h2>
      <p>
        A student can find many friends, but not many best teachers. That is why we take our
        responsibility as teachers seriously, and like to work closely with parents to know and guide
        children in every aspect of their personality.
      </p>
      <p>
        We nurture these traits in our students, so that they live with honour: God-fearing,
        character, courage, competence, clarity and confidence.
      </p>
      <p>
        The next generation defines the type of society in which we will live. Its principles,
        priorities and preservation will rely heavily on what children learn today. The learning
        strategies our students acquire, and the academic success they achieve, carry them beyond our
        campus and into the future.
      </p>
      <h2>To our students</h2>
      <p>
        We encourage you to press towards the goal that is set before you, to win the prize for which
        God has made you. Everyone is a winner at Emmanuel. Everyone leaves a legacy, whether they
        mean to or not, and those who are intentional about it usually leave a better one behind.
      </p>
      <p>
        Never give up! Never quit! It is not sufficient for us to be merely winners. Be a champion!
        God bless you.
      </p>
      <p>In Emmanuel’s wonderful name.</p>
    </Letter>
  </Page>
);

export default PresidentCEO;

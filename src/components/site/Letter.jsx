import "./Letter.scss";

// A message from one of the school's leaders, with their portrait alongside.
const Letter = ({ img, name, facts, children }) => (
  <section className="band">
    <div className="site-wrap letter">
      <aside>
        <img src={img} alt={name} width="320" height="320" />
        <h2>{name}</h2>
        <ul>
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </aside>
      <div className="prose">{children}</div>
    </div>
  </section>
);

export default Letter;

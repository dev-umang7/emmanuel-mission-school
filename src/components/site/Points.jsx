// Titled points set in columns.
const Points = ({ items, columns = 2 }) => (
  <ul className="points" style={{ "--columns": columns }}>
    {items.map((item) => (
      <li key={item.title}>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </li>
    ))}
  </ul>
);

export default Points;

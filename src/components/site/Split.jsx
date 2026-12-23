// A photo beside its text. `flip` puts the photo on the right.
const Split = ({ img, alt, flip, shape = "wide", cutout, children }) => (
  <div className="split" data-flip={flip || undefined}>
    <img src={img} alt={alt} loading="lazy" data-shape={shape} data-cutout={cutout || undefined} />
    <div className="split__text">{children}</div>
  </div>
);

export default Split;

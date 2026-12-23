import { useEffect, useRef, useState } from "react";

// Tracks which child of a list is crossing the middle of the screen.
const useActiveChild = () => {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = [...ref.current.children];
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setActive(items.indexOf(entry.target));
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return [ref, active];
};

export default useActiveChild;

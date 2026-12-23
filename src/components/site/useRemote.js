import { useEffect, useState } from "react";

// Loads optional CMS content. On failure the fallback stays in place, so a
// missing endpoint never leaves a hole in the page. `load` must be stable.
const useRemote = (load, fallback) => {
  const [data, setData] = useState(fallback);

  useEffect(() => {
    let live = true;
    load()
      .then((result) => live && result?.length && setData(result))
      .catch((error) => console.warn("CMS content unavailable:", error.message));
    return () => {
      live = false;
    };
  }, [load]);

  return data;
};

export default useRemote;

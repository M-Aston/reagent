import { useEffect, useState } from "react";

/**
 * Minimal hash router. Hash URLs (#/practice) work on GitHub Pages without
 * any 404 redirect tricks, because the server only ever serves index.html.
 */
export type Route =
  | { page: "dashboard" }
  | { page: "practice"; params: URLSearchParams }
  | { page: "equations"; params: URLSearchParams }
  | { page: "settings" };

function parse(hash: string): Route {
  const [path, query = ""] = hash.replace(/^#\/?/, "").split("?");
  const params = new URLSearchParams(query);
  switch (path) {
    case "practice":
      return { page: "practice", params };
    case "equations":
      return { page: "equations", params };
    case "settings":
      return { page: "settings" };
    default:
      return { page: "dashboard" };
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(location.hash));
  useEffect(() => {
    const on = () => {
      setRoute(parse(location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export function go(path: string) {
  location.hash = path.startsWith("#") ? path : "#" + path;
}

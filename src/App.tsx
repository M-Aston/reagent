import { useRoute } from "./lib/router";
import Dashboard from "./pages/Dashboard";
import Practice from "./pages/Practice";
import Equations from "./pages/Equations";
import Settings from "./pages/Settings";
import { Logo } from "./components/ui";

const NAV = [
  { href: "#/", label: "Dashboard", page: "dashboard" },
  { href: "#/practice", label: "Practise", page: "practice" },
  { href: "#/equations", label: "All equations", page: "equations" },
  { href: "#/settings", label: "Settings & sync", page: "settings" },
] as const;

export default function App() {
  const route = useRoute();
  const inSession = route.page === "practice" && route.params.get("start") === "1";

  return (
    <div className="app">
      {!inSession && (
        <header className="topbar">
          <div className="topbar-inner">
            <a href="#/" className="brand" aria-label="Reagent home">
              <Logo />
              <span className="brand-name">Reagent</span>
              <span className="brand-sub">Edexcel A Level Chemistry</span>
            </a>
            <nav className="nav" aria-label="Main">
              {NAV.map((n) => (
                <a key={n.page} href={n.href} className={route.page === n.page ? "nav-link active" : "nav-link"}>
                  {n.label}
                </a>
              ))}
            </nav>
          </div>
        </header>
      )}
      {route.page === "dashboard" && <Dashboard />}
      {route.page === "practice" && <Practice params={route.params} />}
      {route.page === "equations" && <Equations params={route.params} />}
      {route.page === "settings" && <Settings />}
    </div>
  );
}

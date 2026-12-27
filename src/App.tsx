import { useRef, useState } from "react";
import { version } from "../package.json";
import mark from "./assets/proess.svg";
import { Workspace } from "./workspace/Workspace";
import "./App.css";

function App() {
  const about = useRef<HTMLDialogElement>(null);
  const [theme, setTheme] = useState<"dark" | "light">();

  function toggleTheme() {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = theme ? theme === "dark" : systemDark;
    setTheme(dark ? "light" : "dark");
  }

  return (
    <div className="app" style={{ colorScheme: theme }}>
      <Workspace onAbout={() => about.current?.showModal()} onTheme={toggleTheme} />
      <dialog ref={about} aria-labelledby="brand-title">
        <div className="welcome">
          <div className="identity">
            <img className="brand-mark" src={mark} alt="" />
            <h1 id="brand-title">PRoESS</h1>
            <p className="tagline">Design beyond the screen.</p>
            <p className="description">A print-first creative environment.</p>
            <button onClick={() => about.current?.close()}>Back to workspace</button>
          </div>
          <footer className="version">v{version}</footer>
        </div>
      </dialog>
    </div>
  );
}

export default App;

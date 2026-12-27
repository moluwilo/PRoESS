import { useEffect, useEffectEvent, useState } from "react";
import { Canvas } from "./Canvas";
import { IconButton, Toolbar, ZoomControl } from "./Controls";
import { FilePanel } from "./FilePanel";
import { Properties } from "./Properties";
import type { PreviewLayer, Tool } from "./preview";
import { useViewport } from "./useViewport";
import "./Workspace.css";

const narrow = window.matchMedia("(max-width: 820px)");
type Panels = "both" | "left" | "right" | "none";

function usePanels() {
  const [panels, setPanels] = useState<Panels>(() => narrow.matches ? "none" : "both");
  useEffect(() => {
    const reset = () => setPanels(narrow.matches ? "none" : "both");
    narrow.addEventListener("change", reset);
    return () => narrow.removeEventListener("change", reset);
  }, []);

  function toggle(side: "left" | "right") {
    if (panels === "both") setPanels(side === "left" ? "right" : "left");
    else if (panels === side) setPanels("none");
    else setPanels(panels === "none" || narrow.matches ? side : "both");
  }

  return {
    left: panels === "left" || panels === "both",
    right: panels === "right" || panels === "both",
    toggle,
    minimize: () => setPanels("none"),
  };
}

type WorkspaceProps = { onAbout: () => void; onTheme: () => void };

export function Workspace({ onAbout, onTheme }: WorkspaceProps) {
  const panels = usePanels();
  const viewport = useViewport();
  const [tool, setTool] = useState<Tool>("Select");
  const [space, setSpace] = useState(false);
  const [sample, setSample] = useState(false);
  const [cropMarks, setCropMarks] = useState(false);
  const [selection, setSelection] = useState<PreviewLayer | null>(null);
  const [tab, setTab] = useState<"Design" | "Print">("Design");
  const activeTool = space ? "Hand" : tool;

  function select(layer: PreviewLayer | null) {
    setSelection(layer);
    setTool("Select");
    setTab("Design");
  }

  function showPage() {
    select(null);
    viewport.fitPage();
  }

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
    if (document.querySelector("dialog[open], :popover-open")) return;
    if (event.target instanceof HTMLInputElement && event.code === "Space") return;
    switch (event.key.toLowerCase()) {
      case "v": setTool("Select"); break;
      case "h": setTool("Hand"); break;
      case "z": setTool("Zoom"); break;
      case "escape": select(null); break;
      case " ":
        if (event.target instanceof HTMLButtonElement && event.target.matches(":focus-visible")) return;
        setSpace(true);
        break;
      case "+": case "=": viewport.zoom(1.25); break;
      case "-": viewport.zoom(0.8); break;
      case "0": viewport.setScale(1); break;
      default:
        if (event.shiftKey && event.code === "Digit1") viewport.fitPage();
        else if (activeTool === "Hand" && event.key.startsWith("Arrow")) {
          const dx = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
          const dy = Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp");
          viewport.pan(dx * 24, dy * 24);
        } else return;
    }
    event.preventDefault();
  });

  useEffect(() => {
    const down = (event: KeyboardEvent) => onKeyDown(event);
    const up = (event: KeyboardEvent) => {
      if (event.code === "Space") setSpace(false);
    };
    const blur = () => setSpace(false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  return (
    <main className="workspace" aria-label="PRoESS workspace">
      <FilePanel
        visible={panels.left}
        sample={sample}
        selection={selection}
        onSample={() => {
          setSample(!sample);
          showPage();
        }}
        onFit={showPage}
        onSelect={select}
        onHide={() => panels.toggle("left")}
        onAbout={onAbout}
        onTheme={onTheme}
      />
      {!panels.left && (
        <div className="show-file floating">
          <IconButton icon="left" label="Show file panel" onClick={() => panels.toggle("left")} />
        </div>
      )}
      <section className="stage" aria-label="Canvas" data-inset={!panels.left || !panels.right}>
        <Canvas
          viewport={viewport}
          tool={activeTool}
          sample={sample}
          cropMarks={cropMarks}
          selection={selection}
          onSelect={select}
        />
        <Toolbar active={activeTool} onTool={setTool} />
      </section>
      <aside className={panels.right ? "inspector panel" : "show-properties floating"} aria-label="Inspector">
        <header>
          {panels.right && (
            <IconButton icon="fit" label="Minimize panels" onClick={panels.minimize} />
          )}
          <ZoomControl viewport={viewport} />
          <IconButton
            icon="right"
            label={panels.right ? "Hide properties" : "Show properties"}
            onClick={() => panels.toggle("right")}
          />
        </header>
        {panels.right && (
          <Properties
            tab={tab}
            onTab={setTab}
            selection={selection}
            sample={sample}
            cropMarks={cropMarks}
            onCropMarks={() => setCropMarks(!cropMarks)}
          />
        )}
      </aside>
    </main>
  );
}

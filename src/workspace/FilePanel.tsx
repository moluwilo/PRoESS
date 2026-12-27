import { useState } from "react";
import logo from "../assets/proess.svg";
import poster from "../assets/overprint.svg";
import { IconButton } from "./Controls";
import { Icon } from "./Icon";
import { page, sampleLayers, type PreviewLayer } from "./preview";

type FilePanelProps = {
  visible: boolean;
  sample: boolean;
  selection: PreviewLayer | null;
  onSample: () => void;
  onSelect: (layer: PreviewLayer) => void;
  onFit: () => void;
  onHide: () => void;
  onAbout: () => void;
  onTheme: () => void;
};

export function FilePanel({
  visible, sample, selection, onSample, onSelect, onFit, onHide, onAbout, onTheme,
}: FilePanelProps) {
  const [assets, setAssets] = useState(false);
  const [expanded, setExpanded] = useState(true);

  function toggleSample() {
    onSample();
    setExpanded(true);
    setAssets(false);
  }

  return (
    <aside className="file-panel panel" aria-label="Navigation" hidden={!visible}>
      <nav aria-label="Workspace">
        <button className="logo-button" title="About PRoESS" aria-label="About PRoESS" onClick={onAbout}>
          <img src={logo} draggable={false} alt="" />
        </button>
        <IconButton icon="file" label="File" pressed={!assets} onClick={() => setAssets(false)} />
        <IconButton icon="assets" label="Assets" pressed={assets} onClick={() => setAssets(true)} />
        <IconButton icon="theme" label="Toggle appearance" onClick={onTheme} />
      </nav>
      <div className="file-content">
        <header>
          <strong>{sample ? "Overprint" : "Untitled"}</strong>
          <IconButton icon="left" label="Hide file panel" onClick={onHide} />
        </header>
        {assets ? (
          <section className="assets">
            <h2>Samples</h2>
            <button className="poster-thumbnail" aria-pressed={sample} onClick={toggleSample}>
              <img src={poster} draggable={false} alt="" />
              {sample ? "Hide Overprint" : "Preview Overprint"}
            </button>
          </section>
        ) : (
          <>
            <section>
              <h2>Pages <span className="secondary">1 / 1</span></h2>
              <button className="tree-row current" title="Fit page" onClick={onFit}>
                <Icon name="check" size={16} /> Page 1
              </button>
            </section>
            <section>
              <h2>
                Layers
                {sample && (
                  <IconButton
                    icon={expanded ? "collapse" : "expand"}
                    label={expanded ? "Collapse layers" : "Expand layers"}
                    onClick={() => setExpanded(!expanded)}
                  />
                )}
              </h2>
              <button className="tree-row" aria-pressed={selection === page} onClick={() => onSelect(page)}>
                <Icon name="frame" size={16} /> {page.name}
              </button>
              {sample && expanded && sampleLayers.map((layer) => (
                <button
                  key={layer.name}
                  className="tree-row child"
                  aria-pressed={selection === layer}
                  onClick={() => onSelect(layer)}
                >
                  <Icon name={layer.name === "Rings" ? "rings" : "type"} size={16} /> {layer.name}
                </button>
              ))}
            </section>
          </>
        )}
        <label className="sample-switch">
          <input type="checkbox" role="switch" checked={sample} onChange={toggleSample} />
          Sample poster
        </label>
      </div>
    </aside>
  );
}

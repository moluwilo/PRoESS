import { Icon } from "./Icon";
import { page, type PreviewLayer } from "./preview";

const inks = [
  ["Cyan", "#00b9f2"],
  ["Magenta", "#ff1980"],
  ["Yellow", "#ffdf00"],
  ["Black", "#161617"],
];

function Design({ selection, sample }: { selection: PreviewLayer | null; sample: boolean }) {
  const layer = selection ?? page;
  const isPage = layer === page;
  const rings = layer.name === "Rings";
  const fill = isPage ? "FFFFFF" : "161617";
  return (
    <>
      <section>
        <h2>{isPage ? "Page" : layer.name} <span className="secondary">mm</span></h2>
        {isPage ? (
          <div className="value">
            <Icon name="file" size={16} /> {page.name} <span>Portrait</span>
          </div>
        ) : (
          <div className="pair">
            <div className="value"><span>X</span>{layer.x}</div>
            <div className="value"><span>Y</span>{layer.y}</div>
          </div>
        )}
        <div className="pair">
          <div className="value"><span>W</span>{layer.width}</div>
          <div className="value"><span>H</span>{layer.height}</div>
        </div>
      </section>
      {!rings && (
        <section>
          <h2>Fill</h2>
          <div className="value">
            <i className="swatch" style={{ background: "#" + fill }} />
            {fill} <span className="alpha">100%</span>
          </div>
        </section>
      )}
      {sample && (isPage || rings) && (
        <section>
          <h2>{rings ? "Selection colors" : "Color styles"}</h2>
          {(rings ? inks.slice(0, 3) : inks).map(([name, color]) => (
            <div key={name} className="color-row">
              <i className="swatch" style={{ background: color }} /> {name}
            </div>
          ))}
        </section>
      )}
    </>
  );
}

type PropertiesProps = {
  selection: PreviewLayer | null;
  sample: boolean;
  cropMarks: boolean;
  onCropMarks: () => void;
  tab: "Design" | "Print";
  onTab: (tab: "Design" | "Print") => void;
};

export function Properties({ tab, onTab, selection, sample, cropMarks, onCropMarks }: PropertiesProps) {
  return (
    <>
      <div className="property-tabs" role="group" aria-label="Properties">
        <button aria-pressed={tab === "Design"} onClick={() => onTab("Design")}>Design</button>
        <button aria-pressed={tab === "Print"} onClick={() => onTab("Print")}>Print</button>
      </div>
      {tab === "Design" ? (
        <Design selection={selection} sample={sample} />
      ) : (
        <>
          <section>
            <h2>Page setup</h2>
            <dl>
              <dt>Format</dt><dd>{page.name}</dd>
              <dt>Trim</dt><dd>{page.width} × {page.height} mm</dd>
              <dt>Pages</dt><dd>1</dd>
            </dl>
          </section>
          <section>
            <h2>Preview</h2>
            <label><input type="checkbox" checked={cropMarks} onChange={onCropMarks} /> Crop marks</label>
          </section>
        </>
      )}
    </>
  );
}

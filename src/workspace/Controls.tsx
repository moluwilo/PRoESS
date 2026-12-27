import { useRef } from "react";
import { Icon, type IconName } from "./Icon";
import type { Tool } from "./preview";
import type { Viewport } from "./useViewport";
import { maxScale, minScale } from "./viewport";

type IconButtonProps = {
  icon: IconName;
  label: string;
  pressed?: boolean;
  onClick: () => void;
};

export function IconButton({ icon, label, pressed, onClick }: IconButtonProps) {
  return (
    <button className="icon-button" aria-label={label} title={label} aria-pressed={pressed} onClick={onClick}>
      <Icon name={icon} />
    </button>
  );
}

const tools = [
  { name: "Select", shortcut: "V" },
  { name: "Frame", icon: "frame" },
  { name: "Shape", icon: "shape" },
  { name: "Pen", icon: "pen" },
  { name: "Text", icon: "type" },
  { name: "Hand", shortcut: "H" },
  { name: "Zoom", shortcut: "Z" },
] as const;

export function Toolbar({ active, onTool }: { active: Tool; onTool: (tool: Tool) => void }) {
  return (
    <div className="toolbar floating" role="group" aria-label="Tools">
      {tools.map((tool) => "shortcut" in tool ? (
        <button
          key={tool.name}
          aria-label={tool.name}
          aria-pressed={active === tool.name}
          aria-keyshortcuts={tool.shortcut}
          title={`${tool.name} (${tool.shortcut})`}
          onClick={() => onTool(tool.name)}
        >
          <Icon name={tool.name} size={20} />
        </button>
      ) : (
        <button key={tool.name} disabled aria-label={tool.name} title={`${tool.name} (unavailable)`}>
          <Icon name={tool.icon} size={20} />
          {tool.name === "Shape" && <Icon name="down" size={13} />}
        </button>
      ))}
    </div>
  );
}

export function ZoomControl({ viewport }: { viewport: Viewport }) {
  const menu = useRef<HTMLDivElement>(null);
  const { view, fitPage, zoom, setScale } = viewport;
  return (
    <>
      <button className="zoom-trigger" popoverTarget="zoom-options" title="Zoom and view options">
        {Math.round(view.scale * 100)}% <Icon name="down" size={13} />
      </button>
      <div
        className="zoom-options floating"
        popover="auto"
        id="zoom-options"
        ref={menu}
        onClick={(event) => {
          if ((event.target as Element).closest("button")) menu.current?.hidePopover();
        }}
      >
        <button onClick={fitPage}><Icon name="fit" size={16} />Fit page <kbd>⇧1</kbd></button>
        <button onClick={() => zoom(1.25)} disabled={view.scale >= maxScale}>
          <Icon name="plus" size={16} />Zoom in <kbd>+</kbd>
        </button>
        <button onClick={() => zoom(0.8)} disabled={view.scale <= minScale}>
          <Icon name="minus" size={16} />Zoom out <kbd>−</kbd>
        </button>
        {[0.5, 1, 2].map((scale) => (
          <button key={scale} onClick={() => setScale(scale)}>
            {scale * 100}% {scale === 1 && <kbd>0</kbd>}
          </button>
        ))}
      </div>
    </>
  );
}

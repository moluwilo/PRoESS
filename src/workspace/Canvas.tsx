import { useEffect, useRef, useState, type PointerEvent } from "react";
import poster from "../assets/overprint.svg";
import { page, sampleLayers, type PreviewLayer, type Tool } from "./preview";
import { sheet } from "./viewport";
import type { Viewport } from "./useViewport";

type CanvasProps = {
  viewport: Viewport;
  tool: Tool;
  sample: boolean;
  cropMarks: boolean;
  selection: PreviewLayer | null;
  onSelect: (layer: PreviewLayer | null) => void;
};

export function Canvas({ viewport, tool, sample, cropMarks, selection, onSelect }: CanvasProps) {
  const { areaRef, view, pan, zoom } = viewport;
  const canvasRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current!;
    function onWheel(event: WheelEvent) {
      event.preventDefault();
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
      if (event.ctrlKey || event.metaKey) {
        zoom(Math.exp(-event.deltaY * unit * 0.01), { x: event.clientX, y: event.clientY });
      } else {
        pan(-event.deltaX * unit, -event.deltaY * unit);
      }
    }
    canvas.addEventListener("wheel", onWheel, { passive: false });
    return () => canvas.removeEventListener("wheel", onWheel);
  }, [pan, zoom]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button > 1) return;
    if (event.button === 1 || tool === "Hand") {
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      setDragging(true);
    } else if (tool === "Zoom") {
      zoom(event.altKey ? 0.8 : 1.25, { x: event.clientX, y: event.clientY });
    } else if (!(event.target as Element).closest("button")) {
      onSelect(null);
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    pan(event.clientX - start.x, event.clientY - start.y);
    start.x = event.clientX;
    start.y = event.clientY;
  }

  const layers = sample ? [page, ...sampleLayers] : [page];
  return (
    <div
      ref={canvasRef}
      className="canvas"
      data-tool={dragging ? "Dragging" : tool}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onLostPointerCapture={() => {
        drag.current = null;
        setDragging(false);
      }}
    >
      <div className="view-area" ref={areaRef}>
        <div
          className="sheet"
          style={{
            width: sheet.width * view.scale,
            height: sheet.height * view.scale,
            transform: `translate(-50%, -50%) translate(${view.x}px, ${view.y}px)`,
          }}
        >
          <button className="sheet-label" onClick={() => onSelect(page)}>A4</button>
          {sample && <img src={poster} alt="Overprint sample poster" draggable={false} />}
          {cropMarks && <div className="crop-marks" aria-hidden="true" />}
          {layers.map((layer) => (
            <button
              key={layer.name}
              className="layer-target"
              aria-label={`Select ${layer.name}`}
              aria-pressed={layer === selection}
              onClick={() => onSelect(layer)}
              style={{
                left: `${layer.x / page.width * 100}%`,
                top: `${layer.y / page.height * 100}%`,
                width: `${layer.width / page.width * 100}%`,
                height: `${layer.height / page.height * 100}%`,
              }}
            >
              {layer === selection && (
                <span className="dimensions">{layer.width} × {layer.height} mm</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

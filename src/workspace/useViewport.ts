import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { constrain, fit, zoomAt, type Point, type View } from "./viewport";

export function useViewport() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState({ width: 1, height: 1 });
  const [manual, setManual] = useState<View | null>(null);

  useLayoutEffect(() => {
    const element = areaRef.current!;
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = element;
      if (width && height) setArea({ width, height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const update = useCallback((change: (view: View) => View) => {
    setManual((previous) => {
      const current = previous ? constrain(previous, area) : fit(area);
      return constrain(change(current), area);
    });
  }, [area]);

  const pan = useCallback((dx: number, dy: number) => {
    update((v) => ({ ...v, x: v.x + dx, y: v.y + dy }));
  }, [update]);

  const zoom = useCallback((factor: number, pointer?: Point) => {
    const bounds = areaRef.current!.getBoundingClientRect();
    const anchor = pointer
      ? { x: pointer.x - bounds.left - bounds.width / 2, y: pointer.y - bounds.top - bounds.height / 2 }
      : { x: 0, y: 0 };
    update((v) => zoomAt(v, v.scale * factor, anchor));
  }, [update]);

  return {
    areaRef,
    view: manual ? constrain(manual, area) : fit(area),
    pan,
    zoom,
    setScale: (scale: number) => update((v) => zoomAt(v, scale, { x: 0, y: 0 })),
    fitPage: () => setManual(null),
  };
}

export type Viewport = ReturnType<typeof useViewport>;

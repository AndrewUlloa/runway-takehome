"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";

const WIDTH = 960;
const HEIGHT = 540;
const control =
  "min-h-10 rounded-control border border-line px-3 py-2 text-xs font-medium hover:bg-hover focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40";
type Point = { x: number; y: number };

export function SketchPad({
  onSave,
  onCancel,
}: {
  onSave: (dataUrl: string) => void;
  onCancel: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef<number | null>(null);
  const position = useRef<Point>({ x: WIDTH / 2, y: HEIGHT / 2 });
  const [cursor, setCursor] = useState(position.current);
  const [focused, setFocused] = useState(false);
  const [hasInk, setHasInk] = useState(false);
  const [status, setStatus] = useState("");
  const instructionsId = useId();

  function clear() {
    const context = canvasRef.current?.getContext("2d");
    if (!context) return;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, WIDTH, HEIGHT);
    setHasInk(false);
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!context) return;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, WIDTH, HEIGHT);
    canvas?.focus();
  }, []);

  function draw(from: Point, to: Point) {
    const context = canvasRef.current?.getContext("2d");
    if (!context) return;
    context.strokeStyle = "#242722";
    context.fillStyle = "#242722";
    context.lineWidth = 5;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
    context.beginPath();
    context.arc(to.x, to.y, 2.5, 0, Math.PI * 2);
    context.fill();
    setHasInk(true);
    setStatus("");
  }

  function point(event: PointerEvent<HTMLCanvasElement>): Point {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(
        0,
        Math.min(WIDTH, ((event.clientX - bounds.left) / bounds.width) * WIDTH),
      ),
      y: Math.max(
        0,
        Math.min(
          HEIGHT,
          ((event.clientY - bounds.top) / bounds.height) * HEIGHT,
        ),
      ),
    };
  }

  function move(to: Point, withInk: boolean) {
    if (withInk) draw(position.current, to);
    position.current = to;
    setCursor(to);
  }

  function start(event: PointerEvent<HTMLCanvasElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.focus();
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = event.pointerId;
    const to = point(event);
    position.current = to;
    move(to, true);
  }

  function keyDraw(event: KeyboardEvent<HTMLCanvasElement>) {
    const delta: Record<string, Point> = {
      ArrowLeft: { x: -8, y: 0 },
      ArrowRight: { x: 8, y: 0 },
      ArrowUp: { x: 0, y: -8 },
      ArrowDown: { x: 0, y: 8 },
    };
    const offset = delta[event.key];
    if (!offset || event.metaKey || event.ctrlKey || event.altKey) return;
    event.preventDefault();
    move(
      {
        x: Math.max(0, Math.min(WIDTH, position.current.x + offset.x)),
        y: Math.max(0, Math.min(HEIGHT, position.current.y + offset.y)),
      },
      !event.shiftKey,
    );
  }

  return (
    <section
      aria-label="Sketch a reference"
      className="min-w-0 space-y-3 rounded-control border border-line bg-panel p-3 sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium">Sketch a reference</p>
        <button
          type="button"
          className={control}
          onClick={() => {
            clear();
            canvasRef.current?.focus();
            setStatus("Sketch cleared.");
          }}
          disabled={!hasInk}
        >
          Clear
        </button>
      </div>
      <div
        role="application"
        aria-label="Sketch drawing area"
        className="relative aspect-video overflow-hidden rounded-control border border-line bg-white focus-within:outline-2 focus-within:outline-accent focus-within:outline-offset-2"
      >
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          tabIndex={0}
          role="img"
          aria-label="Sketch canvas. Draw with your pointer or arrow keys."
          aria-describedby={instructionsId}
          className="block h-full w-full touch-none cursor-crosshair outline-none"
          onPointerDown={start}
          onPointerMove={(event) => {
            if (drawing.current === event.pointerId) move(point(event), true);
          }}
          onPointerUp={(event) => {
            if (drawing.current === event.pointerId) {
              move(point(event), true);
              drawing.current = null;
            }
          }}
          onPointerCancel={() => {
            drawing.current = null;
          }}
          onLostPointerCapture={() => {
            drawing.current = null;
          }}
          onKeyDown={keyDraw}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        >
          Draw a reference with your pointer or use the arrow keys while this
          canvas is focused.
        </canvas>
        {focused && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black bg-white/60"
            style={{
              left: `${(cursor.x / WIDTH) * 100}%`,
              top: `${(cursor.y / HEIGHT) * 100}%`,
            }}
          />
        )}
      </div>
      <p id={instructionsId} className="text-xs leading-relaxed text-muted">
        Draw with your pointer. With the canvas focused, arrow keys draw; hold
        Shift to move without drawing.
      </p>
      <div className="flex flex-wrap items-center justify-end gap-2">
        <p role="status" className="me-auto text-xs text-muted">
          {status}
        </p>
        <button type="button" className={control} onClick={onCancel}>
          Cancel
        </button>
        <button
          type="button"
          className={`${control} bg-active text-accent`}
          disabled={!hasInk}
          onClick={() => {
            const canvas = canvasRef.current;
            if (canvas) onSave(canvas.toDataURL("image/png"));
          }}
        >
          Attach sketch
        </button>
      </div>
    </section>
  );
}

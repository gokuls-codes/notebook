import { useEffect, useRef } from "react";

const Canvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.strokeStyle = "white";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const getCoordinates = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);

    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;

    ctx.beginPath();
    const coordinates = getCoordinates(e);
    ctx.moveTo(coordinates.x, coordinates.y);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;

    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;

    const coordinates = getCoordinates(e);
    ctx.lineTo(coordinates.x, coordinates.y);
    ctx.stroke();
  };

  return (
    <canvas
      ref={canvasRef}
      className=" h-full w-full  border touch-none "
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerMove={handlePointerMove}
    ></canvas>
  );
};

export default Canvas;

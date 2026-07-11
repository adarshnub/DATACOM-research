"use client";

import Matter from "matter-js";
import { useEffect, useRef } from "react";

const labels = ["CAT6A", "MPO", "ODF", "PDU", "FTTH", "GPON", "CABINET"];

export function DatacomFooterPhysics() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = parent.clientWidth;
    const height = parent.clientHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const engine = Matter.Engine.create({ gravity: { x: 0, y: reduceMotion ? 0 : 0.72 } });
    const world = engine.world;
    const runner = Matter.Runner.create();
    const bodies = labels.map((label, index) => {
      const body = Matter.Bodies.rectangle(70 + index * 86, -40 - index * 18, 76, 32, {
        restitution: 0.72,
        friction: 0.08,
        chamfer: { radius: 12 },
        label
      });
      Matter.Body.rotate(body, (index - 3) * 0.12);
      return body;
    });

    const bounds = [
      Matter.Bodies.rectangle(width / 2, height + 22, width + 80, 44, { isStatic: true }),
      Matter.Bodies.rectangle(-24, height / 2, 48, height + 120, { isStatic: true }),
      Matter.Bodies.rectangle(width + 24, height / 2, 48, height + 120, { isStatic: true })
    ];

    Matter.Composite.add(world, [...bodies, ...bounds]);

    const context = canvas.getContext("2d");
    if (!context) return;
    context.scale(pixelRatio, pixelRatio);

    let frame = 0;
    let animation = 0;

    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      context.save();
      context.font = "900 12px 'Courier New', monospace";
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (const body of bodies) {
        const { x, y } = body.position;
        context.save();
        context.translate(x, y);
        context.rotate(body.angle);
        context.fillStyle = body.label === "CAT6A" || body.label === "PDU" ? "#d7192a" : "#f7fbff";
        context.strokeStyle = "rgba(255,255,255,.28)";
        context.lineWidth = 1;
        roundedRect(context, -38, -16, 76, 32, 12);
        context.fill();
        context.stroke();
        context.fillStyle = body.label === "CAT6A" || body.label === "PDU" ? "#ffffff" : "#061017";
        context.fillText(body.label, 0, 1);
        context.restore();
      }

      context.restore();
      frame += 1;
      if (frame % 280 === 0) {
        bodies.forEach((body, index) => {
          Matter.Body.setPosition(body, { x: 70 + index * 86, y: -40 - index * 18 });
          Matter.Body.setVelocity(body, { x: 0, y: 0 });
        });
      }
      animation = window.requestAnimationFrame(draw);
    }

    if (!reduceMotion) {
      Matter.Runner.run(runner, engine);
      draw();
    } else {
      draw();
      window.cancelAnimationFrame(animation);
    }

    return () => {
      window.cancelAnimationFrame(animation);
      Matter.Runner.stop(runner);
      Matter.Composite.clear(world, false);
      Matter.Engine.clear(engine);
    };
  }, []);

  return <canvas ref={canvasRef} className="footer-physics" aria-hidden="true" />;
}

function roundedRect(context: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

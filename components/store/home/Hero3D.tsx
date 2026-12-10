"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";
import { ArrowUpRight } from "@/components/icons";
import { byId, productCutImage, type ProductId } from "@/lib/catalog";
import s from "./home.module.css";

// One product per brand on the carousel; the bestseller holds the centre.
const ORBIT: { id: ProductId; angle: number }[] = [
  { id: "oil", angle: 0 },
  { id: "rice", angle: 60 },
  { id: "egf", angle: 120 },
  { id: "bb", angle: 180 },
  { id: "kundal", angle: 240 },
  { id: "purito", angle: 300 },
];

/**
 * The hero's 3D scene: the bestseller in the centre and six bottles circling
 * it on a slow carousel. Each bottle counter-rotates as the ring spins so the
 * flat cutouts always face the camera, and the browser's 3D plane sorting
 * makes them pass in front of and behind the centre bottle. A pointer over
 * the hero tilts the whole scene (mouse only); reduced motion gets a still
 * arrangement.
 */
export function Hero3D() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // Lerp towards the pointer each frame, so the tilt stays smooth without
    // fighting a CSS transition. The loop stops once the scene has settled.
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--rx", cx.toFixed(3) + "deg");
      el.style.setProperty("--ry", cy.toFixed(3) + "deg");
      raf =
        Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02
          ? requestAnimationFrame(tick)
          : 0;
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ty = ((e.clientX - r.left) / r.width - 0.5) * 10;
      tx = ((e.clientY - r.top) / r.height - 0.5) * -6;
      start();
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      start();
    };

    // The whole hero card steers the tilt, not just the orbit itself.
    const area = (el.closest("[data-tilt-area]") ?? el) as HTMLElement;
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className={s.orbitStage}>
      <span aria-hidden className={s.floor} />
      <div className={s.scene}>
        <span aria-hidden className={s.watermark}>
          séra
        </span>

        <div className={s.orbit} role="list" aria-label="Brands on rotation">
          {ORBIT.map(({ id, angle }) => {
            const p = byId(id);
            return (
              <div
                key={id}
                role="listitem"
                className={s.orbitItem}
                style={{ "--a": `${angle}deg` } as CSSProperties}
              >
                <div className={s.billboard}>
                  <Image
                    src={productCutImage(id)}
                    alt={`${p.brand} ${p.shortName}`}
                    width={500}
                    height={500}
                    sizes="(max-width: 700px) 30vw, 180px"
                    className={s.orbitImg}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className={s.centre}>
          <Image
            src={productCutImage("tba")}
            alt="SKIN1004 Madagascar Centella Tone Brightening Capsule Ampoule"
            width={1000}
            height={1000}
            sizes="(max-width: 700px) 56vw, 320px"
            preload
            className={s.centreImg}
          />
        </div>

      </div>
    </div>
  );
}

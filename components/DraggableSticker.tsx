"use client";

import { useEffect, useRef, useState } from "react";
import { assets, type AssetKey } from "@/lib/assets";

type Point = {
  x: number;
  y: number;
};

type DraggableStickerProps = {
  id: string;
  asset: AssetKey;
  alt?: string;
  width: number;
  height: number;
  rotate?: number;
  className?: string;
};

export function DraggableSticker({
  id,
  asset,
  alt = "",
  width,
  height,
  rotate = 0,
  className = "",
}: DraggableStickerProps) {
  const storageKey = `paun-sticker-${id}`;
  const startRef = useRef<Point>({ x: 0, y: 0 });
  const originRef = useRef<Point>({ x: 0, y: 0 });
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return;

    try {
      setOffset(JSON.parse(saved) as Point);
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, [storageKey]);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(offset));
  }, [offset, storageKey]);

  return (
    <button
      type="button"
      aria-label={alt || "Move sticker"}
      className={`draggable-sticker ${className}`}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotate}deg)`,
      }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        startRef.current = { x: event.clientX, y: event.clientY };
        originRef.current = offset;
        setDragging(true);
      }}
      onPointerMove={(event) => {
        if (!dragging) return;

        setOffset({
          x: originRef.current.x + event.clientX - startRef.current.x,
          y: originRef.current.y + event.clientY - startRef.current.y,
        });
      }}
      onPointerUp={(event) => {
        event.currentTarget.releasePointerCapture(event.pointerId);
        setDragging(false);
      }}
      onPointerCancel={() => setDragging(false)}
    >
      <img
        src={assets[asset]}
        alt=""
        width={width}
        height={height}
        draggable={false}
      />
    </button>
  );
}

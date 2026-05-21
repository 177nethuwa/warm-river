import Image from "next/image";
import type { CSSProperties } from "react";
import { assets, type AssetKey } from "@/lib/assets";

type DoodleImageProps = {
  asset: AssetKey;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  useNextImage?: boolean;
  rotate?: number;
  style?: CSSProperties;
};

export function DoodleImage({
  asset,
  alt,
  className = "",
  width = 96,
  height = 96,
  priority = false,
  useNextImage = false,
  rotate = 0,
  style,
}: DoodleImageProps) {
  const transform = `rotate(${rotate}deg)`;

  if (useNextImage) {
    return (
      <Image
        src={assets[asset]}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={className}
        draggable={false}
        style={{ ...style, transform }}
      />
    );
  }

  return (
    <img
      src={assets[asset]}
      alt={alt}
      width={width}
      height={height}
      className={className}
      draggable={false}
      style={{ ...style, transform }}
    />
  );
}

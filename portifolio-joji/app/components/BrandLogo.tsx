import type { CSSProperties } from "react";
import Image from "next/image";
import logoJoji from "@/public/images/logo-joji.png";

interface BrandLogoProps {
  preload?: boolean;
  style?: CSSProperties;
}

/**
 * Renders the static-imported brand mark unoptimized so every placement shares a single
 * content-hashed, immutably cached asset without redundant image optimizations.
 */
export default function BrandLogo({ preload = false, style }: BrandLogoProps) {
  return (
    <Image
      src={logoJoji}
      alt="Joji Ariki"
      unoptimized
      preload={preload}
      style={style}
    />
  );
}

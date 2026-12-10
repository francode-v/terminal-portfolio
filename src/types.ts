import type { AstroComponentFactory } from "astro/runtime/server/index.js";

export interface IconProps {
  size?: number | string;
  class?: string;
}

export type IconComponent = AstroComponentFactory;

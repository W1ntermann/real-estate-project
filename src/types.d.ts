declare module "*.jpg" {
  const src: string;
  export default src;
}

declare module "*.jpeg" {
  const src: string;
  export default src;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.webp" {
  const src: string;
  export default src;
}

declare module "*.svg" {
  import type { FC, SVGProps } from "react";
  const SVG: FC<SVGProps<SVGSVGElement>>;
  export default SVG;
}

declare module "*.mp4" {
  const src: string;
  export default src;
}

declare module "*.mp4.asset.json" {
  const asset: { url: string };
  export default asset;
}

declare module "*.css" {
  const content: void;
  export default content;
}
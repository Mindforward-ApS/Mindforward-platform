// Stand-in for the two Remotion helpers the recreated app screens use (the screens are copied from mindforward-video by
// `pnpm klik:sync`). Outside Remotion, Img is a plain <img> and staticFile points into public/klik/.
import type { ImgHTMLAttributes } from "react";

// eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- the screens pass alt themselves; next/image needs sizes we do not have
export const Img = (p: ImgHTMLAttributes<HTMLImageElement>) => <img {...p} />;
export const staticFile = (file: string) => `/klik/${file.replace(/^\//, "")}`;

// The hero's background photo (a brochure on a desk), shown from 768px up. Shared by <GnHeroBg>
// (the image) and the page's head preload, so both name exactly the same files.
import { getImage } from "astro:assets";
import photo from "@/assets/cdn/69bf5d18179e805064c2989c.avif";

export const HERO_BG_MEDIA = "(min-width: 768px)";
export const heroBg = () =>
  getImage({ src: photo, widths: [768, 1080, 1440].filter((w) => w <= photo.width), format: "webp", quality: 78 });
export const HERO_BG_SIZE = { width: photo.width, height: photo.height };

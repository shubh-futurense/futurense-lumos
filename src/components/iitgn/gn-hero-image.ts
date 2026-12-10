// The hero's background photo (a brochure on a desk), shown from 768px up. Shared by <GnHeroBg>
// (the image) and the page's head preload, so both name exactly the same files.
// The photo is named by its Webflow path so scripts/fetch-assets.mjs downloads it before the build.
import { getImage } from "astro:assets";

const PHOTO = "A/69bf5d18179e805064c2989c_brochure%20half%20gandhinagar.avif";
const local = import.meta.glob<{ default: ImageMetadata }>("/src/assets/cdn/*.{avif,jpg,jpeg,png,webp}", { eager: true });
const photo = local[`/src/assets/cdn/${PHOTO.split("/").pop()!.split("_")[0]}.avif`]?.default;
if (!photo) throw new Error(`Hero photo ${PHOTO} has not been downloaded (npm run assets)`);

export const HERO_BG_MEDIA = "(min-width: 768px)";
export const heroBg = () =>
  getImage({ src: photo, widths: [768, 1080, 1440].filter((w) => w <= photo.width), format: "webp", quality: 78 });
export const HERO_BG_SIZE = { width: photo.width, height: photo.height };

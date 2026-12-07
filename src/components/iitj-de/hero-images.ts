// Optimized hero photos for the IIT Jodhpur program pages, shared by <HeroPicture> (the image)
// and <HeroPreload> (the head links that start downloading it before the stylesheet is parsed).
import { getImage } from "astro:assets";

const local = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/cdn/*.{avif,jpg,jpeg,png,webp}",
  { eager: true },
);

const asset = (src: string) => {
  const file = src.split("/").pop() ?? "";
  const name = `${file.split("_")[0]}.${file.split(".").pop()?.toLowerCase()}`;
  const found = local[`/src/assets/cdn/${name}`]?.default;
  if (!found) throw new Error(`Hero photo ${src} has not been downloaded (npm run assets)`);
  return found;
};

/** The desktop photo shows from this width up (where Webflow's "hide-tablet" ends). */
export const DESKTOP_MEDIA = "(min-width: 992px)";

export async function heroImages(desktop: string, mobile: string) {
  const wideSrc = asset(desktop);
  const tallSrc = asset(mobile);
  const wide = await getImage({
    src: wideSrc,
    widths: [1280, 1600, 1920, 2400].filter((w) => w <= wideSrc.width),
    format: "webp",
    quality: 80,
  });
  const tall = await getImage({
    src: tallSrc,
    widths: [420, 560, 720, 1000].filter((w) => w <= tallSrc.width),
    format: "webp",
    // Phones: a little more compression, since this photo decides how fast the first screen paints.
    quality: 68,
  });
  return { wide, tall, width: tallSrc.width, height: tallSrc.height };
}

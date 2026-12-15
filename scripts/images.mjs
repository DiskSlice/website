// Makes the site's raster images from their sources, with sharp (which Astro
// already installs):
//   assets/og.svg        -> public/og.png        (1200 x 630, the social image)
//   assets/icon-512.png  -> public/icon-180.png  (apple-touch-icon)
// assets/icon-512.png is the app's src-tauri/icons/icon.png. Run `npm run images`
// after changing either source, and commit the results.
import sharp from "sharp";
import "./og.mjs";

await sharp("assets/og.svg", { density: 144 }).resize(1200, 630).png({ compressionLevel: 9 }).toFile("public/og.png");
await sharp("assets/icon-512.png").resize(180, 180).png({ compressionLevel: 9 }).toFile("public/icon-180.png");
console.log("public/og.png and public/icon-180.png written");

// Client photos -> frames without the grey border and the baked-in logo. Run by hand: node scripts/crop-photos.mjs
// Output src/assets/panels/<id>.webp is committed; the 700 KB originals never reach the build.
import sharp from "sharp";
const SRC = "src/assets/client/", OUT = "src/assets/panels/";
// id: [file, left, top, right, bottom] in shares of the original
const P = {
  "tepla-osin": ["216termopaneliteplaosine"], marsel: ["102e"], "svitlo-siri": ["418termopanelisvitlosiritovschinapinoplastue"],
  siri: ["30ceglabezshovnagranitt", .01, .02, .97, .74], "siryi-miks": ["519termopanelisirijmikse"], "grafit-miks": ["620termopaneligrafitmikse"],
  korychnevi: ["115termopanelikorichnevie"], kakao: ["822termopanelikakao"], vintazh: ["923vintazhe"], "sahara-miks": ["1024termopanelisaharamikse"],
  sahara: ["1125termopanelisaharae"], retro: ["1327termopaneliretroe"], bruklin: ["113e"], pidpal: ["1428termopanelipidpale"],
  zhovti: ["1226termopanelizhovtie"], "temnyi-hrafit": ["721termopanelitemnijgrafite"],
};
for (const [id, [file, l = .025, t = .03, r = .97, b = .83]] of Object.entries(P)) {
  const img = sharp(`${SRC}${file}.jpg`); const { width: w, height: h } = await img.metadata();
  await img.extract({ left: Math.round(w * l), top: Math.round(h * t), width: Math.round(w * (r - l)), height: Math.round(h * (b - t)) })
    .webp({ quality: 86 }).toFile(`${OUT}${id}.webp`);
}

// Small samples: brickwork only, no wall behind the panel.
for (const id of Object.keys(P)) {
  const img = sharp(`${OUT}${id}.webp`); const { width: w, height: h } = await img.metadata();
  await img.extract({ left: Math.round(w * .24), top: Math.round(h * .3), width: Math.round(w * .56), height: Math.round(h * .56) })
    .resize(400, 300).webp({ quality: 84 }).toFile(`src/assets/swatches/${id}.webp`);
}
// Favicon: the letter E of the client logo on the logo red.
await sharp({ create: { width: 64, height: 64, channels: 3, background: "#ED1B23" } })
  .composite([{ input: await sharp(`${SRC}logo-energy.png`).extract({ left: 12, top: 5, width: 23, height: 32 }).resize({ height: 44 }).png().toBuffer() }])
  .png().toFile("public/favicon.png");

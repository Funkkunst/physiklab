import fs from "node:fs";
import path from "node:path";

const OUT = "C:/Users/Belloccc/Desktop/Code/Physik Übungen/video-build/assets/img";
fs.mkdirSync(OUT, { recursive: true });

const queries = [
  ["sprint", "Usain Bolt sprint"],
  ["speedometer", "car speedometer"],
  ["ice", "ICE train Germany"],
  ["newton", "Isaac Newton portrait"],
  ["rocket", "Ariane 5 launch"],
  ["apple", "apple fruit"],
  ["battery", "AA battery"],
  ["bulb", "incandescent light bulb"],
  ["circuit", "electronic circuit board"],
  ["powerlines", "electricity power lines"],
  ["cameralens", "camera lens"],
  ["eye", "human eye close up"],
  ["magnifier", "magnifying glass"],
  ["telescope", "telescope observatory"]
];

const UA = "PhysikLab/1.0 (educational project; contact: local)";

async function api(params) {
  const url = "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams(params).toString();
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(res.status + " " + url);
  return res.json();
}

function stripHtml(s) {
  return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

const chosen = {};
for (const [key, q] of queries) {
  try {
    const data = await api({
      action: "query", format: "json", generator: "search",
      gsrsearch: q, gsrnamespace: "6", gsrlimit: "8",
      prop: "imageinfo", iiprop: "url|extmetadata|mime", iiurlwidth: "1600"
    });
    const pages = Object.values(data.query?.pages || {});
    const candidates = [];
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info) continue;
      if (!/^image\/(jpeg|png|webp)$/.test(info.mime || "")) continue;
      const meta = info.extmetadata || {};
      candidates.push({
        title: p.title,
        thumb: info.thumburl,
        url: info.descriptionurl,
        width: info.thumbwidth,
        height: info.thumbheight,
        license: stripHtml(meta.LicenseShortName?.value),
        artist: stripHtml(meta.Artist?.value),
        credit: stripHtml(meta.Credit?.value)
      });
    }
    chosen[key] = candidates;
    console.log("\n##", key, q);
    candidates.slice(0, 6).forEach((c, i) => console.log(i, c.title, "|", c.license, "|", c.artist.slice(0, 60)));
    const pick = candidates[0];
    if (pick) {
      const buf = Buffer.from(await (await fetch(pick.thumb, { headers: { "User-Agent": UA } })).arrayBuffer());
      fs.writeFileSync(path.join(OUT, key + ".jpg"), buf);
      console.log("saved", key + ".jpg", (buf.length / 1024).toFixed(0) + " KB");
    }
  } catch (err) {
    console.log("ERR", key, String(err).slice(0, 200));
  }
}
fs.writeFileSync(path.join(OUT, "credits.json"), JSON.stringify(chosen, null, 2));

// Keep the release independent of third-party media URLs at playback time.
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const Zip = require("adm-zip");
const clips = require("./jay-media.json");
const dir = path.resolve("public/jay");
const cache = path.resolve(".next/cache/jay");
const digest = bytes => createHash("sha256").update(bytes).digest("hex");
async function prepare({file, url, sha256}) {
  const dest = path.join(dir,file);
  const cached = path.join(cache,sha256);
  for (const src of [dest,cached]) {
    if (fs.existsSync(src) && digest(fs.readFileSync(src)) === sha256) {
      if(src !== dest) fs.copyFileSync(src,dest);
      return;
    }
  }
  for(let attempt=1; attempt<=3; attempt++) {
    try {
      const res = await fetch(url,{signal:AbortSignal.timeout(90000)});
      if(!res.ok) throw Error(file+" HTTP "+res.status);
      const bytes = Buffer.from(await res.arrayBuffer());
      if(digest(bytes)!==sha256) throw Error("Unexpected video content for "+file);
      fs.writeFileSync(dest,bytes);
      fs.writeFileSync(cached,bytes);
      return;
    } catch(error) {
      if(attempt===3) throw error;
      await new Promise(resolve=>setTimeout(resolve,attempt*1000));
    }
  }
}
async function build() {
  fs.mkdirSync(cache,{recursive:true});
  await Promise.all(clips.map(prepare));
  const kit = new Zip();
  const names = clips.flatMap(({file})=>[file.replace(".mp4",".jpg"),file]);
  for(const name of [...names,"Episode.jpg","Captions.txt","Start-Here.html"]) {
    kit.addLocalFile(path.join(dir,name));
    kit.getEntry(name).header.method = 0;
  }
  kit.writeZip(path.join(dir,"Jay-Yang-Promo-Kit.zip"));
}
build().catch(error=>{console.error(error);process.exitCode=1});

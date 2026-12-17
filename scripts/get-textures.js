// Downloads planet textures into public/textures. Safe to re-run; failures never break npm install.
const fs = require('fs');
const path = require('path');

const T = 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/';
const P = 'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/';
const FILES = {
  'earth_day.jpg': T + 'earth_atmos_2048.jpg',
  'earth_night.png': T + 'earth_lights_2048.png',
  'earth_spec.jpg': T + 'earth_specular_2048.jpg',
  'earth_clouds.png': T + 'earth_clouds_1024.png',
  'moon.jpg': T + 'moon_1024.jpg',
  'mercury.jpg': P + 'mercurymap.jpg',
  'venus.jpg': P + 'venusmap.jpg',
  'mars.jpg': P + 'marsmap1k.jpg',
  'jupiter.jpg': P + 'jupitermap.jpg',
  'saturn.jpg': P + 'saturnmap.jpg',
  'saturn_ring.jpg': P + 'saturnringcolor.jpg',
  'saturn_ring_alpha.gif': P + 'saturnringpattern.gif',
  'uranus.jpg': P + 'uranusmap.jpg',
  'neptune.jpg': P + 'neptunemap.jpg',
  'stars.png': P + 'galaxy_starfield.png',
};

(async () => {
  const dir = process.argv[2] || path.join(__dirname, '..', 'public', 'textures');
  fs.mkdirSync(dir, { recursive: true });
  let ok = 0, fail = 0;
  for (const [name, url] of Object.entries(FILES)) {
    const file = path.join(dir, name);
    if (fs.existsSync(file) && fs.statSync(file).size > 1000) { ok++; continue; }
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      ok++;
    } catch (e) {
      fail++; console.warn(`Could not download ${name}: ${e.message}`);
    }
  }
  console.log(`Textures ready: ${ok} ok, ${fail} failed. Failed ones fall back to generated textures.`);
})();

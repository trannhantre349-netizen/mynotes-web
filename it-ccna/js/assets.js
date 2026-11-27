/* ============================================================
   assets.js — Manifest + bộ nạp ảnh AI-gen (chibi theme)
   - Nạp ảnh nền thành phố + nhân vật (nền trong suốt)
   - Tự cắt viền trong suốt thừa (trim alpha) để vẽ chuẩn tâm
   ============================================================ */
const ASSETS = {
  bg: 'assets/img/bg_city.png',
  chars: {
    p: 'assets/img/char_player.png',
    lan: 'assets/img/npc_lan.png',
    tuan: 'assets/img/npc_tuan.png',
    huong: 'assets/img/npc_huong.png',
    duc: 'assets/img/npc_duc.png',
    linh: 'assets/img/npc_linh.png',
    khoa: 'assets/img/npc_khoa.png',
    mai: 'assets/img/npc_mai.png',
    son: 'assets/img/npc_son.png'
  }
};

const IMG = { bg: null, chars: {} };
let assetsReady = false;

/* Cắt viền trong suốt quanh nhân vật, trả về canvas gọn theo bbox alpha */
function trimImage(im, pad = 6) {
  try {
    const w = im.naturalWidth, h = im.naturalHeight;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, w, h).data;
    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        if (d[(y * w + x) * 4 + 3] > 16) {
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < 0) return c; // ảnh trống? giữ nguyên
    minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad);
    maxX = Math.min(w - 1, maxX + pad); maxY = Math.min(h - 1, maxY + pad);
    const cw = maxX - minX + 1, ch = maxY - minY + 1;
    const out = document.createElement('canvas'); out.width = cw; out.height = ch;
    out.getContext('2d').drawImage(c, minX, minY, cw, ch, 0, 0, cw, ch);
    return out;
  } catch (e) { return im; }
}

function loadOne(src) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
  });
}

(function preloadAssets() {
  const jobs = [];
  jobs.push(loadOne(ASSETS.bg).then(im => { IMG.bg = im; }));
  Object.entries(ASSETS.chars).forEach(([k, src]) => {
    jobs.push(loadOne(src).then(im => { if (im) IMG.chars[k] = trimImage(im); }));
  });
  Promise.all(jobs).then(() => {
    assetsReady = true;
    // Nền đã có -> dựng lại background thế giới bằng ảnh AI
    try { if (typeof buildWorldBG === 'function') buildWorldBG(); } catch (e) {}
  });
})();

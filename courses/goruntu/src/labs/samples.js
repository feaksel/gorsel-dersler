// Lab örnek görselleri ve yüklenen fotoğraflar için ortak yardımcılar
export const assetUrl = (p) => `${import.meta.env.BASE_URL || '/'}${String(p || '').replace(/^\//, '')}`;

export const SAMPLES = [
  { id: 'earth', label: 'Dünya (Apollo 17)', src: 'img/samples/earth.webp', license: 'Public domain · NASA' },
  { id: 'hubble', label: 'Hubble Ultra Derin Alan', src: 'img/samples/hubble.webp', license: 'Public domain · NASA/ESA' },
  { id: 'delta', label: 'Lena Deltası (Landsat)', src: 'img/samples/delta.webp', license: 'Public domain · Landsat' },
];

const cache = new Map();

export function loadImage(src) {
  if (cache.has(src)) return cache.get(src);
  const p = new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Görsel yüklenemedi: ${src}`));
    img.src = assetUrl(src);
  });
  cache.set(src, p);
  return p;
}

/** Görüntüyü kare (size×size) kırpıp RGBA ImageData benzeri nesne döndürür. */
export function imageToRGBA(img, size = 256) {
  const cv = document.createElement('canvas');
  cv.width = size; cv.height = size;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  const side = Math.min(iw, ih);
  const sx = (iw - side) / 2, sy = (ih - side) / 2;
  cx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
  return { data: cx.getImageData(0, 0, size, size).data, w: size, h: size };
}

export async function loadSampleRGBA(sampleId, size = 256) {
  const s = SAMPLES.find((x) => x.id === sampleId) || SAMPLES[0];
  const img = await loadImage(s.src);
  return imageToRGBA(img, size);
}

export async function fileToRGBA(file, size = 256) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => reject(new Error('Fotoğraf okunamadı'));
      im.src = url;
    });
    return imageToRGBA(img, size);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Canvas'a RGBA dizisini (w×h) hedef kutuya çizer (offscreen önbellekli). */
export function makeImageCanvas(w, h) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const cx = cv.getContext('2d');
  return {
    canvas: cv,
    put(rgba) {
      const id = new ImageData(new Uint8ClampedArray(rgba), w, h);
      cx.putImageData(id, 0, 0);
    },
  };
}

/** Gri Float32Array'i (0..255) renkli ya da gri RGBA'ya çevirir. */
export function grayToRGBA(gray, w, h, mapFn = null) {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    let r, g, b;
    if (mapFn) { [r, g, b] = mapFn(gray[i]); }
    else { const v = Math.max(0, Math.min(255, Math.round(gray[i]))); r = g = b = v; }
    out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = 255;
  }
  return out;
}

// WGS-84 jeodezi ve koordinat dönüşümleri (saf fonksiyonlar; tarayıcı ve Node'da aynı çalışır)
export const WGS84 = {
  a: 6378137.0,
  f: 1 / 298.257223563,
  b: 6356752.314245179,
  e2: 0.0066943799901413165,
  ep2: 0.006739496742276434,
  omega: 7.2921150e-5, // rad/s
  mu: 3.986004418e14,
  c: 299792458.0,
};
WGS84.e2 = 2 * WGS84.f - WGS84.f * WGS84.f;
WGS84.b = WGS84.a * (1 - WGS84.f);
WGS84.ep2 = WGS84.e2 / (1 - WGS84.e2);

export const D2R = Math.PI / 180;
export const R2D = 180 / Math.PI;

export function primeVerticalRadius(latRad) {
  const s = Math.sin(latRad);
  return WGS84.a / Math.sqrt(1 - WGS84.e2 * s * s);
}

/** Jeodezik enlem/boylam (derece), yükseklik (m) → ECEF (m). */
export function geodeticToEcef(latDeg, lonDeg, h = 0) {
  const lat = latDeg * D2R, lon = lonDeg * D2R;
  const sLat = Math.sin(lat), cLat = Math.cos(lat);
  const sLon = Math.sin(lon), cLon = Math.cos(lon);
  const N = primeVerticalRadius(lat);
  const x = (N + h) * cLat * cLon;
  const y = (N + h) * cLat * sLon;
  const z = (N * (1 - WGS84.e2) + h) * sLat;
  return { x, y, z, N };
}

/** ECEF (m) → jeodezik enlem/boylam (derece), yükseklik (m); yinelemeli çözüm. */
export function ecefToGeodetic(x, y, z) {
  const lon = Math.atan2(y, x);
  const p = Math.hypot(x, y);
  if (p < 1e-9) {
    const lat = z >= 0 ? 90 : -90;
    const N = primeVerticalRadius(lat * D2R);
    const h = Math.abs(z) - N * (1 - WGS84.e2);
    return { latDeg: lat, lonDeg: lon * R2D, h };
  }
  let lat = Math.atan2(z, p * (1 - WGS84.e2));
  let N = primeVerticalRadius(lat);
  let h = p / Math.cos(lat) - N;
  for (let i = 0; i < 12; i++) {
    N = primeVerticalRadius(lat);
    const next = Math.atan2(z + WGS84.e2 * N * Math.sin(lat), p);
    if (Math.abs(next - lat) < 1e-13) { lat = next; break; }
    lat = next;
  }
  N = primeVerticalRadius(lat);
  h = p / Math.cos(lat) - N;
  return { latDeg: lat * R2D, lonDeg: lon * R2D, h };
}

/** ECEF fark vektörü → yerel NED (referans lat0/lon0). */
export function ecefToNed(dx, dy, dz, lat0Deg, lon0Deg) {
  const lat = lat0Deg * D2R, lon = lon0Deg * D2R;
  const sLat = Math.sin(lat), cLat = Math.cos(lat);
  const sLon = Math.sin(lon), cLon = Math.cos(lon);
  const n = -sLat * cLon * dx - sLat * sLon * dy + cLat * dz;
  const e = -sLon * dx + cLon * dy;
  const d = -cLat * cLon * dx - cLat * sLon * dy - sLat * dz;
  return { n, e, d };
}

/** Yerel NED → ECEF fark vektörü. */
export function nedToEcef(n, e, d, lat0Deg, lon0Deg) {
  const lat = lat0Deg * D2R, lon = lon0Deg * D2R;
  const sLat = Math.sin(lat), cLat = Math.cos(lat);
  const sLon = Math.sin(lon), cLon = Math.cos(lon);
  const dx = -sLat * cLon * n - sLon * e - cLat * cLon * d;
  const dy = -sLat * sLon * n + cLon * e - cLat * sLon * d;
  const dz = cLat * n - sLat * d;
  return { dx, dy, dz };
}

/** ECEF fark vektörü → yerel ENU. */
export function ecefToEnu(dx, dy, dz, lat0Deg, lon0Deg) {
  const lat = lat0Deg * D2R, lon = lon0Deg * D2R;
  const sLat = Math.sin(lat), cLat = Math.cos(lat);
  const sLon = Math.sin(lon), cLon = Math.cos(lon);
  const e = -sLon * dx + cLon * dy;
  const n = -sLat * cLon * dx - sLat * sLon * dy + cLat * dz;
  const u = cLat * cLon * dx + cLat * sLon * dy + sLat * dz;
  return { e, n, u };
}

/** NED vektörü → ENU vektörü: (n,e,d) → (e,n,−d). */
export function nedToEnu(n, e, d) {
  return { e, n, u: -d };
}

// Temel dönüşler (NED gövde→nav: R_bn = Rz(yaw) Ry(pitch) Rx(roll);
// pitch pozitif burun yukarı, roll pozitif sağ kanat aşağı, yaw kuzeyden doğuya).
export function rotX(deg) {
  const a = deg * D2R, c = Math.cos(a), s = Math.sin(a);
  return [[1, 0, 0], [0, c, -s], [0, s, c]];
}
export function rotY(deg) {
  const a = deg * D2R, c = Math.cos(a), s = Math.sin(a);
  return [[c, 0, s], [0, 1, 0], [-s, 0, c]];
}
export function rotZ(deg) {
  const a = deg * D2R, c = Math.cos(a), s = Math.sin(a);
  return [[c, -s, 0], [s, c, 0], [0, 0, 1]];
}

export function bodyToNav(rollDeg, pitchDeg, yawDeg) {
  const rx = rotX(rollDeg), ry = rotY(pitchDeg), rz = rotZ(yawDeg);
  const rzry = [
    [rz[0][0] * ry[0][0] + rz[0][1] * ry[1][0] + rz[0][2] * ry[2][0], rz[0][0] * ry[0][1] + rz[0][1] * ry[1][1] + rz[0][2] * ry[2][1], rz[0][0] * ry[0][2] + rz[0][1] * ry[1][2] + rz[0][2] * ry[2][2]],
    [rz[1][0] * ry[0][0] + rz[1][1] * ry[1][0] + rz[1][2] * ry[2][0], rz[1][0] * ry[0][1] + rz[1][1] * ry[1][1] + rz[1][2] * ry[2][1], rz[1][0] * ry[0][2] + rz[1][1] * ry[1][2] + rz[1][2] * ry[2][2]],
    [rz[2][0] * ry[0][0] + rz[2][1] * ry[1][0] + rz[2][2] * ry[2][0], rz[2][0] * ry[0][1] + rz[2][1] * ry[1][1] + rz[2][2] * ry[2][1], rz[2][0] * ry[0][2] + rz[2][1] * ry[1][2] + rz[2][2] * ry[2][2]],
  ];
  return rzry.map((row, i) => row.map((_, j) => rzry[i][0] * rx[0][j] + rzry[i][1] * rx[1][j] + rzry[i][2] * rx[2][j]));
}

/** Yerel hız bileşenlerinden yer hızı ve rota açısı (kuzeyden saat yönü, 0..360°). */
export function courseAngle(vN, vE) {
  const gs = Math.hypot(vN, vE);
  let chi = Math.atan2(vE, vN) * R2D;
  if (chi < 0) chi += 360;
  return { groundSpeed: gs, courseDeg: chi };
}

/** Somigliana yerçekimi ivmesi (m/s²). */
export function gravity(latDeg, h = 0) {
  const s = Math.sin(latDeg * D2R);
  const g0 = 9.7803253359 * (1 + 0.00193185265241 * s * s) / Math.sqrt(1 - 0.00669437999014 * s * s);
  return g0 - 3.086e-6 * h;
}

/** Enlem φ'de 1° kuzey ve 1° doğu yer değiştirmesi (m) — yerel yaklaşım. */
export function degreeDistances(latDeg) {
  const phi = latDeg * D2R;
  const M = WGS84.a * (1 - WGS84.e2) / Math.pow(1 - WGS84.e2 * Math.sin(phi) ** 2, 1.5);
  const N = primeVerticalRadius(phi);
  return { north: (M * D2R), east: (N * Math.cos(phi) * D2R) };
}

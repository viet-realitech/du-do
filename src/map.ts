import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, MultiPolygon, Geometry } from 'geojson';
import { F, PROVINCES, provGroup, provName, regionName, regime2, type HistEvent, type Region } from './data';
import { S, save, rt, curPick, optOf, visEv } from './state';
import { esc } from './ui/dom';
import { quality, onQuality } from './ui/quality';
import { fill, flag, pal, land as landC, sea as seaC } from './ui/bits';
import { SND, buzz } from './audio';
import { checkBadges } from './badges';
import { isTouring, pauseTour, tourEra } from './tour';
import { openEvent } from './screens/event';
import { endScene, scenePaused } from './scene';

/* Map of Vietnam in 1858–2026 frames. SVG user space is 390 × H; the projection
   is fixed so markers, labels and zoom targets share one coordinate system. */
export const W = 390;
export const H = 400;
/* The SVG viewBox always contains the W × H core and grows to the container's aspect ratio
   (phone, iPad portrait, landscape panel), so the whole country stays in view. Geometry is
   drawn well beyond the core so the extra margin is never empty. */
const PAD = 1000;

type Prov = Feature<MultiPolygon> & { n: string; g: Region };
type Sel<T extends d3.BaseType = SVGPathElement, D = unknown> = d3.Selection<T, D, d3.BaseType, unknown>;
type Pt = { p: [number, number] };

const G = {} as {
  k: number;
  /** Extra scale for labels/markers so a big map frame doesn't blow them up ×2 (1 on phones). */
  f: number;
  /** px màn hình cho một đơn vị viewBox (khi k = 1). */
  px: number;
  svg: Sel<SVGSVGElement>;
  /** Nền tĩnh (biển, lưới, gợn sóng bờ biển) và lớp cảnh động: hai <svg> riêng = hai lớp vẽ riêng, cùng phép zoom. */
  bg: Sel<SVGSVGElement>; fxs: Sel<SVGSVGElement>;
  Z: Sel<SVGGElement>; Zb: Sel<SVGGElement>; Zf: Sel<SVGGElement>;
  defs: Sel<SVGDefsElement>;
  provs: Prov[];
  laF: Feature<Geometry>;
  khF: Feature<Geometry>;
  pv: Sel<SVGPathElement, Prov>;
  la: Sel; kh: Sel; qtn: Sel; edge: Sel; sel: Sel; hl: Sel; indo: Sel; base: Sel;
  jpr: Sel<SVGRectElement>; spot: Sel<SVGRectElement>; spotC: Sel<SVGRadialGradientElement>; rough: Sel<SVGFilterElement>; fxdefs: Sel<SVGDefsElement>;
  l17: Sel<SVGLineElement>;
  sea: Sel<SVGRectElement>; vig: Sel<SVGRectElement>; grat: Sel; rip: Sel<SVGGElement>; r0: Sel<SVGGElement>; modern: Sel;
  others: d3.Selection<SVGPathElement | d3.BaseType, Feature<Geometry>, SVGGElement, unknown>;
  labels: Sel<SVGGElement>; cities: Sel<SVGGElement>; mk: Sel<SVGGElement>; call: Sel<SVGGElement>; homeG: Sel<SVGGElement>; fx: Sel<SVGGElement>;
  zoom: d3.ZoomBehavior<SVGSVGElement, unknown>;
};
G.k = 1;
G.f = 1;
G.px = 1;
let proj: d3.GeoProjection;
let path: d3.GeoPath;
let ready = false;

/** Build the map once the (lazy-loaded) world atlas arrives; paintMap() is a no-op until then. */
export async function initMap(): Promise<void> {
  const svg = d3.select<SVGSVGElement, unknown>('#map');
  G.svg = svg;
  G.bg = d3.select<SVGSVGElement, unknown>('#mapbg');
  G.fxs = d3.select<SVGSVGElement, unknown>('#mapfx');
  let world: unknown;
  try {
    world = (await import('./data/region-50m.json')).default;
  } catch {
    svg.append('text').attr('x', W / 2).attr('y', H / 2).attr('text-anchor', 'middle').style('fill', 'var(--ink)').text('Không tải được dữ liệu bản đồ');
    return;
  }
  const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
  const fc = (topojson.feature(topo, topo.objects.countries) as unknown as { features: Feature<Geometry>[] }).features;
  const by = (id: number) => fc.find(f => +f.id! === id)!;
  const vn = by(704), la = by(418), kh = by(116);
  const others = fc.filter(f => ![704, 418, 116].includes(+f.id!));

  // Province rings come from geoBoundaries with mixed winding; d3 wants clockwise exteriors.
  const provs: Prov[] = PROVINCES.map(p => {
    const polys = p.c.map(pg => (d3.geoArea({ type: 'Polygon', coordinates: pg }) > 2 * Math.PI ? pg.map(r => r.slice().reverse()) : pg));
    return { type: 'Feature', n: p.n, g: provGroup(p.n), properties: {}, geometry: { type: 'MultiPolygon', coordinates: polys } } as Prov;
  });
  G.provs = provs; G.laF = la; G.khF = kh;

  proj = d3.geoMercator().fitExtent([[6, 4], [384, H - 4]], { type: 'MultiPoint', coordinates: [[101.2, 8.2], [115.2, 23.6]] });
  proj.clipExtent([[-PAD, -PAD], [W + PAD, H + PAD]]);
  path = d3.geoPath(proj);
  const y17 = proj([105, 17])![1];

  const defs = svg.append('defs');
  G.defs = defs;
  const cl = defs.append('clipPath').attr('id', 'vnclip');
  provs.forEach(f => cl.append('path').attr('d', path(f)));
  defs.append('clipPath').attr('id', 'n17').append('rect').attr('x', -50).attr('y', -50).attr('width', 500).attr('height', y17 + 50);
  const gl = defs.append('filter').attr('id', 'glow').attr('x', '-10%').attr('y', '-10%').attr('width', '120%').attr('height', '120%');
  gl.append('feGaussianBlur').attr('stdDeviation', 2.2).attr('result', 'b');
  const gm = gl.append('feMerge');
  gm.append('feMergeNode').attr('in', 'b');
  gm.append('feMergeNode').attr('in', 'SourceGraphic');
  // Lưu trữ: paper vignette and a hand-engraved wobble on the land.
  const vg = defs.append('radialGradient').attr('id', 'vig');
  vg.append('stop').attr('offset', '55%').attr('stop-color', '#5f4c36').attr('stop-opacity', 0);
  vg.append('stop').attr('offset', '100%').attr('stop-color', '#5f4c36').attr('stop-opacity', 0.28);
  // vùng lọc tính theo đơn vị bản đồ quanh phần đang thấy (fitRough), không theo khung bao của cả nhóm đất
  // (đất vẽ tràn ±PAD: ~2600 đơn vị vuông, Safari lọc cả vùng ấy bằng CPU mỗi lần vẽ lại)
  const rf = G.rough = defs.append('filter').attr('id', 'rough').attr('filterUnits', 'userSpaceOnUse');
  rf.append('feTurbulence').attr('type', 'fractalNoise').attr('baseFrequency', 0.045).attr('numOctaves', 2).attr('seed', 7).attr('result', 't');
  rf.append('feDisplacementMap').attr('in', 'SourceGraphic').attr('in2', 't').attr('scale', 3.5).attr('xChannelSelector', 'R').attr('yChannelSelector', 'G');

  // Biển, lưới kinh – vĩ, gợn sóng bờ biển nằm trên <svg id="mapbg"> phía sau (lớp vẽ riêng): đổi năm, sóng đổi chủ,
  // cảnh động, đóng trang… chỉ vẽ lại lớp đất phía trên, không vẽ lại 12 nét gợn sóng dày quanh cả khu vực.
  G.sea = G.bg.append('rect').attr('x', -PAD).attr('y', -PAD).attr('width', W + 2 * PAD).attr('height', H + 2 * PAD);
  const Zb = G.Zb = G.bg.append('g');
  // chạm vào biển: đóng khung tỉnh (lớp nền không nhận chạm)
  svg.append('rect').attr('x', -PAD).attr('y', -PAD).attr('width', W + 2 * PAD).attr('height', H + 2 * PAD).attr('fill', 'none').style('pointer-events', 'all').on('click', hidePop);
  const Z = svg.append('g');
  G.Z = Z;
  G.vig = svg.append('rect').attr('fill', 'url(#vig)').style('pointer-events', 'none');
  G.grat = Zb.append('path').attr('d', path(d3.geoGraticule().step([2, 2])())).attr('fill', 'none').style('stroke', 'var(--ink2)')
    .attr('stroke-opacity', 0.35).attr('stroke-width', 0.6).attr('vector-effect', 'non-scaling-stroke').style('pointer-events', 'none');

  // Radar-like ripples around the coastline.
  const land = topojson.merge(topo, topo.objects.countries.geometries.filter(g => g.type) as any);
  const rip = G.rip = Zb.append('g').attr('class', 'rip').attr('fill', 'none').style('pointer-events', 'none');
  [26, 20, 15, 10.5, 7, 4].forEach((w, i) => {
    rip.append('path').attr('d', path(land)).style('stroke', 'var(--rip)').attr('stroke-opacity', 0.14 + i * 0.06).attr('stroke-width', w);
    rip.append('path').attr('class', 'seaS').attr('d', path(land)).attr('stroke-width', w - 1.3);
  });

  const R0 = G.r0 = Z.append('g');
  // nền đất đặc dưới mọi lớp tô: nửa trong của các vệt đồng mức (nét vẽ đè đường bờ) không lộ qua màu thuộc địa / tranh chấp trong mờ
  G.base = R0.append('path').attr('d', path(land)).style('pointer-events', 'none');
  G.others = R0.append('g').selectAll('path').data(others).join('path').attr('d', path).style('stroke', 'var(--ink3)')
    .attr('stroke-width', 0.6).attr('vector-effect', 'non-scaling-stroke').on('click', hidePop);
  G.la = R0.append('path').attr('d', path(la)).style('stroke', 'var(--ink2)').attr('stroke-width', 0.7).attr('vector-effect', 'non-scaling-stroke')
    .style('cursor', 'pointer').on('click', ev => showPop(ev, 'la'));
  G.kh = R0.append('path').attr('d', path(kh)).style('stroke', 'var(--ink2)').attr('stroke-width', 0.7).attr('vector-effect', 'non-scaling-stroke')
    .style('cursor', 'pointer').on('click', ev => showPop(ev, 'kh'));
  R0.append('g').selectAll('path').data(provs).join('path').attr('d', path).attr('fill', 'none').style('stroke', 'var(--ink)')
    .attr('stroke-width', 2.4).attr('vector-effect', 'non-scaling-stroke');
  G.pv = R0.append('g').selectAll<SVGPathElement, Prov>('path').data(provs).join('path').attr('d', path).style('stroke', 'var(--ink)')
    .attr('stroke-opacity', 0.16).attr('stroke-width', 0.5).attr('vector-effect', 'non-scaling-stroke').style('cursor', 'pointer')
    .on('click', (ev, d) => showPop(ev, d)); // không CSS transition độ mờ: sóng đổi chủ (d3) đã chuyển dần, hai hiệu ứng chồng nhau vẽ lại cả bản đồ ~1,5 s
  const qt = provs.find(p => p.g === 'QT')!;
  G.qtn = R0.append('path').attr('d', path(qt)).attr('clip-path', 'url(#n17)').style('pointer-events', 'none');
  G.jpr = R0.append('rect').attr('clip-path', 'url(#vnclip)').attr('x', -PAD).attr('y', -PAD).attr('width', W + 2 * PAD).attr('height', H + 2 * PAD).attr('fill', 'url(#p-jp)').attr('opacity', 0).style('pointer-events', 'none');
  G.edge = R0.append('path').attr('d', path(vn)).attr('clip-path', 'url(#vnclip)').attr('fill', 'none').style('stroke', 'var(--ink)')
    .attr('stroke-opacity', 0.3).attr('stroke-width', 8).style('pointer-events', 'none');
  // cảnh trận đánh: phủ một lớp màu giấy lên lãnh thổ để mũi tên, quân cờ cùng màu với nền (đỏ trên đỏ, vàng trên vàng) nổi lên
  R0.append('rect').attr('class', 'dimr').attr('x', -PAD).attr('y', -PAD).attr('width', W + 2 * PAD).attr('height', H + 2 * PAD).style('pointer-events', 'none');
  G.l17 = R0.append('line').attr('clip-path', 'url(#vnclip)').attr('x1', -PAD).attr('x2', W + PAD).attr('y1', y17).attr('y2', y17).style('stroke', 'var(--ink)')
    .attr('stroke-width', 2.2).attr('stroke-dasharray', '5 3').attr('vector-effect', 'non-scaling-stroke').style('pointer-events', 'none');
  G.sel = R0.append('path').attr('fill', 'none').style('stroke', 'var(--red)').attr('stroke-width', 2).attr('vector-effect', 'non-scaling-stroke').style('pointer-events', 'none');
  G.modern = R0.append('path').attr('d', path(vn)).attr('fill', 'none').style('stroke', 'var(--red)').attr('stroke-width', 1.2).attr('stroke-dasharray', '2 2.5')
    .attr('vector-effect', 'non-scaling-stroke').style('pointer-events', 'none').attr('opacity', 0);
  G.indo = R0.append('path').attr('d', path({ type: 'FeatureCollection', features: [vn, la, kh] })).attr('fill', 'none').attr('stroke', '#3f5b8c')
    .attr('stroke-width', 2.4).attr('stroke-opacity', 0.5).attr('stroke-dasharray', '8 4').attr('vector-effect', 'non-scaling-stroke').style('pointer-events', 'none');

  // Tour spotlight: darken everything but a soft circle around the focused event. Một gradient tròn (trong suốt ở giữa,
  // đặc màu giấy từ bán kính trở ra) tô thẳng lên lớp phủ, không dùng mask: mask bắt vẽ lại cả lớp phủ 1600 đơn vị
  // mỗi khung hình khi bay, và mỗi lần đổi bán kính. Tắt hẳn (display: none) khi không có tour.
  const sg = G.spotC = defs.append('radialGradient').attr('id', 'spotg').attr('gradientUnits', 'userSpaceOnUse').attr('r', 60);
  sg.append('stop').attr('offset', '45%').style('stop-color', 'var(--paper)').attr('stop-opacity', 0);
  sg.append('stop').attr('offset', '100%').style('stop-color', 'var(--paper)').attr('stop-opacity', 1);
  G.spot = Z.append('rect').attr('x', -600).attr('y', -600).attr('width', 1600).attr('height', 1600).attr('fill', 'url(#spotg)')
    .attr('opacity', 0).style('display', 'none').style('pointer-events', 'none');
  G.hl = Z.append('path').style('fill', 'var(--acc)').attr('fill-opacity', 0.22).style('stroke', 'var(--acc)').attr('stroke-width', 2.2)
    .attr('vector-effect', 'non-scaling-stroke').style('pointer-events', 'none');

  G.labels = Z.append('g').style('font-family', 'var(--serif)').style('fill', 'var(--ink2)').attr('text-anchor', 'middle').style('pointer-events', 'none');
  ([
    ['TRUNG QUỐC', 108.6, 23.0, 11, 3], ['L À O', 102.7, 19.6, 11, 3], ['THÁI LAN', 102.3, 15.3, 11, 3], ['CAMPUCHIA', 104.9, 12.9, 11, 2],
    ['Biển Đông', 112.3, 13.6, 15, 1, 1], ['Vịnh Bắc Bộ', 107.9, 19.9, 11, 0, 1], ['Vịnh Thái Lan', 102.2, 10.4, 11, 0, 1],
    ['Q.đ. Hoàng Sa', 112.2, 17.4, 11, 0, 1, 1], ['Q.đ. Trường Sa', 114.1, 11.1, 11, 0, 1, 1],
  ] as [string, number, number, number, number, number?, number?][]).forEach(([t, x, y, s, ls, it, dk]) => {
    const n = G.labels.append('text').datum<Pt>({ p: proj([x, y])! }).attr('font-size', s).attr('letter-spacing', ls).attr('font-style', it ? 'italic' : null).text(t);
    if (dk) n.style('fill', 'var(--ink)');
  });
  const isl = Z.append('g').style('fill', 'var(--ink)').style('pointer-events', 'none');
  [[111.6, 16.5], [112.3, 16.8], [111.9, 16.2], [112.7, 16.6], [114.2, 10.4], [113.6, 9.9], [114.4, 9.4], [114.0, 8.9], [114.9, 10.0]].forEach(q => {
    const p = proj(q as [number, number])!;
    isl.append('circle').attr('cx', p[0]).attr('cy', p[1]).attr('r', 1.6);
  });
  G.cities = Z.append('g').style('font-family', 'var(--serif)').attr('font-size', 12.5).style('fill', 'var(--ink)').style('pointer-events', 'none');
  ([['Hà Nội', 105.85, 21.03, -1], ['Huế', 107.58, 16.46, 1], ['Đà Nẵng', 108.22, 16.07, 1], ['Sài Gòn', 106.70, 10.78, 1]] as [string, number, number, number][])
    .forEach(([t, x, y, side]) => {
      const g = G.cities.append('g').datum<Pt>({ p: proj([x, y])! });
      g.append('circle').attr('r', 2.6).style('fill', 'var(--paper)').style('stroke', 'var(--ink)').attr('stroke-width', 1.3);
      g.append('text').attr('x', side * 6).attr('y', 4).attr('text-anchor', side < 0 ? 'end' : 'start').attr('data-city', t)
        .style('stroke', 'var(--paper)').attr('stroke-width', 3).attr('paint-order', 'stroke').text(t);
    });
  G.homeG = Z.append('g').attr('class', 'home').style('pointer-events', 'none');
  G.mk = Z.append('g');
  // cảnh động của sự kiện (scene.ts) và nhãn tên sự kiện của tour: trên <svg id="mapfx"> riêng chồng lên bản đồ, nên
  // mũi tên, khói, vòng sáng chạy mỗi khung hình chỉ vẽ lại lớp này, không vẽ lại tỉnh, mẫu tô, đường biên bên dưới
  G.fxdefs = G.fxs.append('defs');
  const Zf = G.Zf = G.fxs.append('g');
  G.fx = Zf.append('g').attr('class', 'fxl').style('pointer-events', 'none');
  G.call = Zf.append('g').style('pointer-events', 'none');

  // K_MIN < 1: cảnh hải trình dài thu cả bản đồ nhỏ lại; người dùng chụm / cuộn cũng đi được tới đó (không nhảy về 1)
  G.zoom = d3.zoom<SVGSVGElement, unknown>().scaleExtent([K_MIN, 8]).on('zoom', ev => {
    if (ev.sourceEvent) { userMoves++; if (isTouring()) pauseTour('map'); } // kéo / chụm: tạm dừng, yên 5 s thì chạy tiếp (cả Đọc sử)
    zgen++;
    G.k = ev.transform.k;
    const t = String(ev.transform);
    Z.attr('transform', t); Zb.attr('transform', t); Zf.attr('transform', t);
    rescale();
    if (G.k > 1.3 && !S.zoomed) { S.zoomed = true; save(); checkBadges(); }
  });
  // Mọi máy (iPad Pro báo 8 nhân nên trước đây không được hưởng): lớp gợn sóng quanh bờ biển (12 đường viền cả khu
  // vực, nét dày) và bộ lọc nét cổ (Lưu trữ) là phần tốn công vẽ nhất khi bản đồ bay / kéo / chụm (đo trên iPad Pro
  // giả lập, CPU chậm 4 lần: bay 16 → 40 khung hình/giây khi ẩn chúng). Tạm ẩn trong lúc chuyển động.
  // Chỉ khi bản đồ thật sự di chuyển (một cú chạm chọn tỉnh không làm gợn sóng nháy).
  // Bảo hiểm: d3 có thể không báo 'end' (phần tử dưới ngón tay bị gỡ giữa cử chỉ): hiện lại sau 300 ms yên.
  {
    let t = 0;
    const still = () => { clearTimeout(t); if (moving) { moving = false; deco(); labelsSoon(); hatch(); } };
    G.zoom.on('zoom.lite', () => { if (!moving) { moving = true; deco(); } clearTimeout(t); t = window.setTimeout(still, 300); })
      .on('end.lite', still);
  }
  svg.call(G.zoom).on('dblclick.zoom', null);
  // nút zoom, chạm bản đồ nghiêng là thao tác của người dùng như vuốt / chụm: tạm dừng (Chơi) hay dừng tour, kết thúc cảnh động
  const byUser = () => { userMoves++; if (isTouring()) pauseTour('map'); };
  // chạm / cuộn trên bản đồ đang nghiêng: làm phẳng ngay trước khi d3 tính điểm neo (tránh bản đồ trượt dưới ngón tay)
  // cảnh đang giữ bằng ❚❚ (để chỉ vào bản đồ): một cú chạm không xoá cả cảnh; lăn chuột / chụm để xem chỗ khác thì vẫn cắt
  const flat = (ev: Event) => { if (ev.type !== 'wheel' && scenePaused()) return; if (document.getElementById('mapwrap')?.classList.contains('tilt')) { endScene(true); byUser(); } }; // cảnh bị cắt: tour không đứng chờ trên bản đồ trống
  for (const t of ['pointerdown', 'touchstart', 'wheel']) svg.node()!.addEventListener(t, flat, { capture: true, passive: true });
  document.getElementById('zin')!.onclick = () => { byUser(); svg.transition().duration(300).call(G.zoom.scaleBy, 1.6); };
  document.getElementById('zout')!.onclick = () => { byUser(); svg.transition().duration(300).call(G.zoom.scaleBy, 1 / 1.6); };
  document.getElementById('zrs')!.onclick = () => { byUser(); svg.transition().duration(400).call(G.zoom.transform, d3.zoomIdentity); hidePop(); };
  fitViewBox();
  new ResizeObserver(fitViewBox).observe(svg.node()!);
  ready = true;
  themeMap();
  rescale();
  onQuality(themeMap); // mức hiệu ứng đổi (tự chỉnh / Cài đặt): gợn sóng, nét cổ theo mức mới
}

/* Bản đồ đang chuyển động (bay / kéo / chụm) hay đang kéo thanh năm: tạm bỏ gợn sóng và bộ lọc nét cổ. */
let moving = false, busy = false;
/** Nét cổ (Lưu trữ): bộ lọc làm rung nét đất; tắt ở mức hiệu ứng thấp. */
const roughOn = () => S.theme === 'archive' && S.mstyle !== 'flat' && quality() >= 2;
function deco(): void {
  if (!G.rip) return;
  putS(G.rip.node()!, 'visibility', moving ? 'hidden' : '');
  // lúc yên: vùng lọc theo phần đang thấy (gợn sóng ẩn khi bay, giữ vùng cũ tới lúc dừng)
  const co = roughOn() && (moving || fitRough());
  put(G.rip.node()!, 'filter', co ? 'url(#rough)' : null);
  put(G.r0.node()!, 'filter', co && !moving && !busy ? 'url(#rough)' : null);
}
/** Vùng lọc nét cổ = phần bản đồ đang thấy cộng một lề, đặt lại mỗi khi bản đồ dừng (deco) và khi đổi cỡ khung.
    Vùng cố định cỡ toàn cảnh nhỏ nhất lớn theo k²: Safari bỏ hẳn bộ lọc quá ~16,8 triệu điểm ảnh thiết bị, nên từ k ≈ 2
    (iPad ngang) cả lớp đất biến mất khi dừng. Vùng vẫn quá 12 triệu điểm ảnh (màn rất lớn): false, không dùng nét cổ.
    Lề, độ rung (độ dời, cỡ hạt nhiễu tính theo đơn vị bản đồ) chia theo k: cùng cỡ trên màn hình ở mọi mức zoom, nên vùng
    lọc luôn xấp xỉ khung nhìn (lề cố định 12 đơn vị lớn theo k: màn máy tính lớn quá ngưỡng ngay khi phóng to). */
function fitRough(): boolean {
  const n = G.svg.node()!, vb = n.viewBox.baseVal, t = d3.zoomTransform(n), k = t.k, m = 12 / k;
  if (!vb || !vb.width) return false;
  const w = vb.width / k + 2 * m, h = vb.height / k + 2 * m, d = k * G.px * (window.devicePixelRatio || 1);
  if (w * d * h * d > 12e6) return false;
  const r = G.rough.node()!, f = (v: number) => Math.round(v * 100) / 100;
  put(r, 'x', f((vb.x - t.x) / k - m)); put(r, 'y', f((vb.y - t.y) / k - m)); put(r, 'width', f(w)); put(r, 'height', f(h));
  put(r.firstElementChild!, 'baseFrequency', Math.round(450 * k) / 1e4);
  put(r.lastElementChild!, 'scale', Math.round(350 / k) / 100);
  return true;
}
/** Kéo thanh năm (view.ts): mỗi năm vẽ lại đất; bỏ bộ lọc nét cổ trong lúc kéo (Safari lọc lại cả vùng bằng CPU). */
export function mapBusy(on: boolean): void {
  if (busy === on) return;
  busy = on;
  if (ready) deco();
  if (!on) labelsSoon(); // thả thanh năm: dấu sự kiện của năm mới
}

function buildPatterns(): void {
  const c = pal();
  G.defs.selectAll('pattern').remove();
  const pat = (id: string, w: number, h: number, rot: number, draw: (p: Sel<SVGPatternElement>) => void) => {
    const p = G.defs.append('pattern').attr('id', id).attr('patternUnits', 'userSpaceOnUse').attr('width', w).attr('height', h);
    p.attr('data-rot', rot);
    draw(p);
  };
  pat('p-bh', 6, 6, 45, p => { p.append('rect').attr('width', 6).attr('height', 6).attr('fill', c.bh1); p.append('rect').attr('width', 2).attr('height', 6).attr('fill', c.bh2); });
  pat('p-tc', 10, 10, 45, p => { p.append('rect').attr('width', 5).attr('height', 10).attr('fill', c.red); p.append('rect').attr('x', 5).attr('width', 5).attr('height', 10).attr('fill', c.phap); });
  pat('p-dnph', 10, 10, 45, p => { p.append('rect').attr('width', 5).attr('height', 10).attr('fill', c.dainam); p.append('rect').attr('x', 5).attr('width', 5).attr('height', 10).attr('fill', c.phap); });
  pat('p-vnch', 20, 22, 0, p => { p.append('rect').attr('width', 20).attr('height', 22).attr('fill', c.yel); [8, 11, 14].forEach(y => p.append('rect').attr('y', y).attr('width', 20).attr('height', 1.6).attr('fill', c.red)); });
  pat('p-cmlt', 20, 24, 0, p => { p.append('rect').attr('width', 20).attr('height', 12).attr('fill', c.red); p.append('rect').attr('y', 12).attr('width', 20).attr('height', 12).attr('fill', c.blue); });
  pat('p-jp', 14, 14, 0, p => { p.append('circle').attr('cx', 7).attr('cy', 7).attr('r', 2).attr('fill', c.jp).attr('opacity', 0.8); });
  pat('p-sea', 6, 6, 30, p => { p.append('rect').attr('width', 6).attr('height', 6).attr('fill', seaC()); p.append('circle').attr('cx', 3).attr('cy', 3).attr('r', 1.05).attr('fill', '#16130f').attr('opacity', 0.32); });
  hatchK = 0; hatch();
}
/** Nét gạch của vùng tranh chấp tính theo đơn vị bản đồ nên phóng theo bản đồ: cảnh trận phóng gần thì nét thành những
    dải to bằng ngón tay. Giữ nét tối đa gấp đôi cỡ gốc trên màn hình; chỉ đặt lại khi bản đồ đã yên (không vẽ lại mỗi khung). */
let hatchK = 0;
function hatch(): void {
  const s = +(1 / Math.max(1, (G.k || 1) / G.f / 2)).toFixed(3);
  if (s === hatchK || !G.defs) return;
  hatchK = s;
  G.defs.selectAll<SVGPatternElement, unknown>('pattern').each(function () {
    const rot = +(this.dataset.rot || 0), t = `${rot ? `rotate(${rot})` : ''}${s < 1 ? ` scale(${s})` : ''}`.trim();
    if (t) this.setAttribute('patternTransform', t); else this.removeAttribute('patternTransform');
  });
}

/** Apply the look (theme, palette, map style, overlays) without rebuilding the map. */
export function themeMap(): void {
  if (!G.defs) return;
  buildPatterns();
  const th = S.theme, q = quality();
  G.sea.attr('fill', th === 'poster' ? 'url(#p-sea)' : seaC());
  G.rip.selectAll('.seaS').attr('stroke', seaC());
  // ẩn / hiện bằng lớp CSS (cảnh trận tắt hẳn); mức hiệu ứng thấp: không gợn sóng
  G.rip.classed('off', !((th === 'archive' && S.mstyle !== 'flat') || th === 'night') || q < 2); // nét cổ: deco()
  G.others.attr('fill', landC()).attr('stroke-width', th === 'poster' ? 1.2 : 0.6);
  G.base.attr('fill', landC());
  document.getElementById('mapwrap')?.style.setProperty('--seac', seaC()); // nền khung = màu biển: bản đồ nghiêng không để lộ dải đen phía trên
  deco();
  shown(G.vig, th === 'archive' && S.mstyle !== 'flat' ? 1 : 0);
  shown(G.edge, th === 'poster' ? 0 : 1);
  G.grat.attr('stroke-opacity', th === 'night' ? 0.35 : 0.18);
  shown(G.grat, S.grat ? 1 : 0);
  shown(G.modern, S.modern ? 1 : 0);
  paintMap(true);
  labelsSoon(); // đổi giao diện đổi phông: bề ngang nhãn thành phố đổi theo
}

/** Grow the viewBox around the W × H core to match the map frame's aspect ratio. */
function fitViewBox(): void {
  // kích thước bố cục (bỏ qua transform: bản đồ có thể đang nghiêng khi vào trận)
  const n = G.svg.node()!, r = { width: n.clientWidth, height: n.clientHeight };
  if (!r.width || !r.height) return;
  n.closest<HTMLElement>('.mapwrap')?.style.setProperty('--persp', `${Math.round(Math.max(900, r.height * 2.75))}px`);
  const a = r.width / r.height;
  const vw = Math.max(W, H * a), vh = Math.max(H, W / a);
  const box: [[number, number], [number, number]] = [[(W - vw) / 2, (H - vh) / 2], [(W + vw) / 2, (H + vh) / 2]];
  const vb = `${box[0][0]} ${box[0][1]} ${vw} ${vh}`;
  for (const s of [G.svg, G.bg, G.fxs]) s.attr('viewBox', vb).attr('preserveAspectRatio', 'xMidYMid meet');
  G.vig.attr('x', box[0][0]).attr('y', box[0][1]).attr('width', vw).attr('height', vh);
  const px = r.width / vw; // screen px per SVG unit
  // cho kéo bản đồ lên khỏi thanh tour (~90 px dưới) và xuống khỏi nhãn trên cùng (~44 px): mũi Cà Mau không bị che
  G.zoom.extent(box).translateExtent([[box[0][0], box[0][1] - 44 / px], [box[1][0], box[1][1] + 90 / px]]);
  G.f = Math.min(1, 1.3 / px);
  G.px = px;
  rescale();
  deco(); // vùng lọc nét cổ theo khung mới
  labelsSoon();
}

/** Keep markers, labels and callouts at constant screen size while zoomed. */
let lastK = NaN;
function rescale(): void {
  if (!ready) return;
  const k = (G.k || 1) / G.f;
  // zoom không đổi (vẽ lại theo năm, kéo thanh năm): chỉ đặt cho phần tử mới. Ghi lại cùng giá trị vẫn bắt trình duyệt
  // vẽ lại: bán kính vùng sáng của tour ghi lại mỗi lần đổi năm từng làm vẽ lại cả bản đồ (~300 ms mỗi khung trên CPU chậm)
  const same = k === lastK;
  lastK = k;
  if (!same) G.spotC.attr('r', 75 / k);
  const keep = (d: Pt) => `translate(${d.p}) scale(${1 / k})`;
  const fresh = function (this: Element) { return !same || !this.hasAttribute('transform'); };
  G.call.selectAll<SVGGElement, Pt>('g.co').filter(fresh).attr('transform', keep);
  G.labels.selectAll<SVGTextElement, Pt>('text').filter(fresh).attr('transform', keep);
  G.cities.selectAll<SVGGElement, Pt>('g').filter(fresh).attr('transform', keep);
  G.mk.selectAll<SVGGElement, Pt>('g.m').filter(fresh).attr('transform', keep);
  G.homeG.selectAll<SVGGElement, Pt>('g').filter(fresh).attr('transform', keep);
}

/** Đặt thuộc tính chỉ khi giá trị đổi (null: bỏ thuộc tính): vẽ lại theo năm ghi hàng chục thuộc tính mỗi khung hình. */
function put(n: Element, k: string, v: string | number | null): void {
  const s = v === null ? null : String(v);
  if (n.getAttribute(k) === s) return;
  if (s === null) n.removeAttribute(k); else n.setAttribute(k, s);
}
/** Như put cho thuộc tính CSS viết trên phần tử. */
function putS(n: SVGElement | HTMLElement, k: string, v: string): void {
  if (n.style.getPropertyValue(k) !== v) n.style.setProperty(k, v);
}
/** Lớp phủ tuỳ năm (vạch 17, Nhật chiếm đóng…): ẩn hẳn (display: none) thay vì độ mờ 0, khỏi vẽ cả lớp vô hình. */
function shown(s: Sel<any>, op: number): void {
  const n = s.node() as SVGElement;
  put(n, 'opacity', op);
  putS(n, 'display', op ? '' : 'none');
}

/* ---------- region popover ---------- */
export function hidePop(): void {
  document.getElementById('pop')?.remove();
  if (ready) G.sel.attr('d', null);
}

function showPop(ev: MouseEvent, d: Prov | 'la' | 'kh'): void {
  ev.stopPropagation();
  const y = S.year, R = regime2(y);
  let title: string, fac, sub: string;
  if (d === 'la' || d === 'kh') {
    title = d === 'la' ? 'Lào' : 'Campuchia';
    fac = d === 'la' ? R.laos : R.camb;
    sub = fac ? 'Thuộc Liên bang Đông Dương' : 'Quốc gia láng giềng';
    G.sel.attr('d', null);
  } else {
    const [mx, my] = d3.pointer(ev, G.Z.node());
    const ll = proj.invert!([mx, my]);
    const north = !!ll && ll[1] > 17;
    const g = d.g === 'QT' ? (R.l17 && north ? 'T1' : 'T2') : d.g;
    fac = R.reg[g];
    title = regionName(d.g, y, north);
    sub = 'Tỉnh ' + provName(d.n) + ' (địa giới hôm nay)';
    G.sel.attr('d', path(d));
  }
  document.getElementById('pop')?.remove();
  const el = document.createElement('div');
  el.id = 'pop';
  el.innerHTML = `<div class="row sb" style="gap:8px"><b>${esc(title)}</b><span class="mono muted">${y}</span></div>
    <div class="row" style="gap:7px;margin-top:5px;font-size:calc(14.5px*var(--ts))">${fac ? flag(fac) + esc(F[fac].n) : '<span class="muted">Không thuộc Đông Dương</span>'}</div>
    <div class="muted" style="font-size:calc(13px*var(--ts));margin-top:3px">${esc(sub)}</div>`;
  document.getElementById('mapwrap')!.appendChild(el);
  if (!S.mapTapped) { S.mapTapped = true; save(); checkBadges(); }
  SND.tick();
  buzz(8);
}

let homeAt = '';
/** Quê nhà của dòng họ (chế độ Chơi): nhà nhỏ có mái, luôn hiện trên bản đồ. */
export function paintHome(l: [number, number] | null): void {
  if (!ready) return;
  const key = l ? l.join(',') : '';
  if (key === homeAt) return; // vẽ lại theo năm: nhà vẫn ở chỗ cũ, không dựng lại (mỗi lần dựng là một lần vẽ lại vùng ấy)
  homeAt = key;
  labelsSoon();
  G.homeG.selectAll('*').remove();
  if (!l) return;
  const g = G.homeG.append('g').datum<Pt>({ p: proj(l)! });
  g.append('circle').attr('r', 9).style('fill', 'var(--acc)').attr('opacity', 0.18);
  g.append('path').attr('d', 'M-5,1 L0,-5 L5,1 L5,6 L-5,6 Z').style('fill', 'var(--paper)').style('stroke', 'var(--acc)').attr('stroke-width', 1.6).attr('stroke-linejoin', 'round');
  g.append('rect').attr('x', -1.5).attr('y', 2).attr('width', 3).attr('height', 4).style('fill', 'var(--acc)');
  rescale();
}

/* ---------- per-year paint ---------- */
const regOf = (g: Region) => (g === 'QT' ? 'T2' : g);

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const cyOf = new WeakMap<Prov, number>();
/** Tỉnh đang chuyển dần độ mờ (đổi hướng của chương) tới mức nào. */
const dimTo = new WeakMap<Element, string>();
let lastShift = 0;

/** Repaint for the current year; `quiet` skips the regime-change wave (used for look changes). */
export function paintMap(quiet = false, y = S.year): void {
  if (!ready) return;
  const R = regime2(y), te = tourEra(), pk = te && y === S.year ? optOf(te) : curPick(y); // tour qua mốc khép chương (ĐBP 1954): hướng của chương ấy
  const dim = !!(pk && pk.fac && R.legend.includes(pk.fac));
  const op = (d: Prov) => (dim && R.reg[regOf(d.g)] !== pk!.fac ? 0.5 : 1);
  // Provinces that changed hands sweep in north → south, with a low drum. Chỉ ghi khi màu / độ mờ đổi.
  const moved = new Set<SVGPathElement>(), still = quiet || calm.matches;
  G.pv.interrupt().each(function (d) {
    const b = this.getAttribute('fill'), f = fill(R.reg[regOf(d.g)]);
    if (b === f) return;
    this.setAttribute('fill', f);
    if (b != null) moved.add(this);
  });
  G.pv.each(function (d) {
    const o = String(op(d));
    if (moved.has(this) && !still) { d3.select(this).interrupt('dim'); dimTo.delete(this); return; } // sóng đổi chủ lo phần này
    if (dimTo.get(this) === o || this.getAttribute('opacity') === o) return; // đang chuyển dần tới đúng mức ấy: không bắt đầu lại
    // đổi hướng của chương (tỉnh không thuộc phe bạn mờ đi): chuyển dần 0,3 s như trước, bằng d3 (không CSS transition).
    // Đang kéo thanh năm: đặt thẳng (mỗi khung hình vẽ lại, chuyển dần chỉ làm cả bản đồ vẽ lại suốt lúc kéo)
    d3.select(this).interrupt('dim');
    if (still || busy || this.getAttribute('opacity') === null) { dimTo.delete(this); this.setAttribute('opacity', o); return; }
    dimTo.set(this, o);
    d3.select(this).transition('dim').duration(300).attr('opacity', o).on('end', () => dimTo.delete(this));
  });
  if (moved.size && !still) {
    const cy = (d: Prov) => { if (!cyOf.has(d)) cyOf.set(d, path.centroid(d)[1]); return cyOf.get(d)!; };
    G.pv.filter(function () { return moved.has(this); }).attr('opacity', 0.1).transition().delay(d => Math.max(0, cy(d) / H) * 520).duration(650).ease(d3.easeCubicOut).attr('opacity', op);
    if (Date.now() - lastShift > 700) { SND.shift(); lastShift = Date.now(); }
  }
  put(G.qtn.node()!, 'fill', fill(R.reg.T1));
  shown(G.qtn, R.l17 ? (dim && R.reg.T1 !== pk!.fac ? 0.5 : 1) : 0);
  shown(G.jpr, R.jp ? 1 : 0);
  put(G.la.node()!, 'fill', fill(R.laos));
  put(G.kh.node()!, 'fill', fill(R.camb));
  shown(G.l17, R.l17 ? 1 : 0);
  shown(G.indo, R.laos || R.camb ? 1 : 0);
  const sg = G.cities.select<SVGTextElement>('text[data-city="Sài Gòn"]'), sgT = y >= 1976 ? 'TP. HCM' : 'Sài Gòn';
  if (sg.text() !== sgT) sg.text(sgT);

  // Event markers for the last three years. Keyed join: markers that stay in the window keep their element, so a
  // finger resting on one is not detached mid-gesture (that left d3's touch gesture stuck and the map frozen).
  type Mk = Pt & { v: HistEvent };
  const near = visEv().filter(v => v.y <= y && v.y >= y - 3).map(v => ({ v, p: proj(v.l)! }) as Mk);
  const sel = G.mk.selectAll<SVGGElement, Mk>('g.m').data(near, d => d.v.id);
  sel.exit().remove();
  const ent = sel.enter().append('g').attr('class', 'm').style('cursor', 'pointer')
    .on('click', (ev: MouseEvent, d: Mk) => { ev.stopPropagation(); openEvent(d.v.id); });
  ent.each(function (d) {
    const g = d3.select(this), v = d.v;
    if (v.diary) g.append('path').attr('class', 'mk').attr('d', 'M0,-7 L6,0 L0,7 L-6,0Z');
    else if (v.k === 'Trận đánh') g.append('rect').attr('class', 'mk').attr('x', -5).attr('y', -5).attr('width', 10).attr('height', 10).attr('transform', 'rotate(45)');
    else if (v.k === 'Hiệp ước') g.append('rect').attr('class', 'mk').attr('x', -5).attr('y', -4).attr('width', 10).attr('height', 8);
    else g.append('circle').attr('class', 'mk').attr('r', 5.5);
    g.select('.mk').style('stroke', 'var(--paper)').attr('stroke-width', 1.5);
  });
  ent.merge(sel).each(function (d) {
    const g = d3.select(this), v = d.v, on = rt.focusEv?.id === v.id;
    const pulse = g.select('circle.pulse');
    if (on && pulse.empty()) g.insert('circle', ':first-child').attr('r', 8).attr('fill', 'none').style('stroke', 'var(--red)').attr('stroke-width', 2).attr('class', 'pulse');
    else if (!on && !pulse.empty()) pulse.remove();
    const m = g.select<SVGElement>('.mk').node()!;
    if (v.diary) putS(m, 'fill', on ? 'var(--red)' : 'var(--acc)');
    else { putS(m, 'fill', on ? 'var(--red)' : 'var(--ink)'); put(m, 'opacity', on ? 1 : 0.65); }
  });
  highlight();
  rescale();
  // năm khác hay dấu sự kiện đổi: xét lại nhãn thành phố khi đã yên (không trong lúc kéo thanh năm: mapBusy(false) lo)
  if ((y !== labelY || !sel.exit().empty() || !ent.empty()) && !busy) labelsSoon();
  labelY = y;
}

/* ---------- nhãn thành phố bị che ---------- */
type Bx = [number, number, number, number];
let labelY = NaN, lpT = 0;
/** Xét lại bốn nhãn thành phố sau khi bản đồ đã yên (zoom dừng, đổi năm, thả thanh năm, đổi khung, cảnh động hay phần
    xem lại vừa gỡ): không bao giờ trong lúc bay, kéo hay mỗi khung hình. */
export function labelsSoon(): void {
  if (!ready) return;
  clearTimeout(lpT);
  lpT = window.setTimeout(labelPass, 350);
}
/** Hộp bao của phần tử, đổi ra px trong khung SVG (trước phép nghiêng). #map và #mapfx cùng khung, cùng viewBox, cùng
    nghiêng, nên so trong khung này là so đúng chỗ trên màn hình, kể cả khi bản đồ đang nghiêng. */
function boxIn(n: SVGGraphicsElement, m: DOMMatrix): Bx {
  const b = n.getBBox();
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const x of [b.x, b.x + b.width]) for (const y of [b.y, b.y + b.height]) {
    const X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f;
    x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y);
  }
  return [x0, y0, x1, y1];
}
/** Các quãng [đầu, cuối] (đo dọc nét) đang có mực của một nét có stroke-dasharray, stroke-dashoffset: đoạn đường đi giấu
    phần chưa tới bằng một khoảng trống dài hơn nó (scene.ts), nét đứt chỉ có mực ở các vạch. */
function dashOn(da: number[], off: number, len: number): [number, number][] {
  if (!da.some(x => x > 0)) return [[0, len]];
  const pat = da.length % 2 ? da.concat(da) : da, per = pat.reduce((a, x) => a + x, 0), out: [number, number][] = [];
  let s = -(((off % per) + per) % per);
  for (let i = 0; s < len && out.length < 400 && i < 4000; i++) {
    const d = pat[i % pat.length], a = Math.max(0, s), b = Math.min(len, s + d);
    if (!(i % 2) && b - a > len * 1e-4) out.push([a, b]); // vạch còn lại vài phần tỉ do làm tròn số: chưa có mực
    s += d;
  }
  return out;
}
/** Điểm mực dọc một nét không tô (đoạn đường đi, vòng sóng, đường ranh nét đứt), cách nhau ~3 px, kèm nửa bề dày nét:
    hộp bao của một nét chéo, nét cong hay nét đứt phủ cả chỗ không có mực, và đoạn đường chưa vẽ tới vẫn có hộp. */
function inkAlong(n: SVGGeometryElement, m: DOMMatrix, cs: CSSStyleDeclaration, out: [number, number, number][]): void {
  let len = 0;
  try { len = n.getTotalLength(); } catch { return; }
  if (!(len > 0)) return;
  const num = (v: string) => v.split(/[\s,]+/).map(parseFloat).filter(x => x >= 0);
  const sc = Math.hypot(m.a, m.b) || 1, hw = ((parseFloat(cs.strokeWidth) || 1) * sc) / 2;
  for (const [a, b] of dashOn(cs.strokeDasharray === 'none' ? [] : num(cs.strokeDasharray), parseFloat(cs.strokeDashoffset) || 0, len)) {
    const c = Math.min(120, Math.ceil(((b - a) * sc) / 3));
    for (let i = 0; i <= c; i++) {
      const p = n.getPointAtLength(a + ((b - a) * i) / (c || 1));
      out.push([m.a * p.x + m.c * p.y + m.e, m.b * p.x + m.d * p.y + m.f, hw]);
    }
  }
}
/** Phần tử hay nhóm chứa nó (tới lớp `top`) đang trong suốt: chưa hiện (đầu mũi tên chưa tới, quân cờ chưa đi), hay đang
    mờ dần để gỡ (endScene). */
function unseen(n: Element, top: Element): boolean {
  for (let e: Element | null = n; e && e !== top; e = e.parentElement) {
    if (e.getAttribute('opacity') === '0' || (e as SVGElement).style.opacity === '0') return true;
  }
  return false;
}
/** Nhãn thành phố (Hà Nội, Huế, Đà Nẵng, Sài Gòn) mà một dấu đang thấy thật sự đè lên thì mờ hẳn đi: dấu sự kiện, dấu
    nhà, và những gì cỡ dấu của cảnh động và tour trên lớp #mapfx (quân cờ, chấm, đầu mũi tên, đoạn đường đi; không tính
    nét dài hay khung chú dẫn). Hình tô đặc so bằng hộp bao; nét không tô so bằng các điểm mực dọc phần nét đang hiện (đoạn
    đường chưa vẽ tới, khoảng trống của nét đứt không che chữ nào). Chỉ ghi khi độ mờ của nhãn đổi: vẽ lại cùng năm không
    ghi gì (e2e/perf.spec.ts). */
function labelPass(): void {
  if (moving || busy || document.hidden) return; // đang bay / kéo: lần dừng sau sẽ gọi lại
  if (!G.svg.node()!.getBoundingClientRect().width) return; // bản đồ đang ẩn
  const bx: Bx[] = [], ink: [number, number, number][] = [];
  const glyph = (n: SVGGraphicsElement) => { const m = n.getCTM(); if (m) bx.push(boxIn(n, m)); };
  G.mk.node()!.querySelectorAll<SVGGraphicsElement>('g.m > .mk').forEach(glyph);
  G.homeG.node()!.querySelectorAll<SVGGraphicsElement>('path').forEach(glyph);
  const top = G.Zf.node()!;
  for (const n of top.querySelectorAll<SVGGraphicsElement>('circle, rect, path, text, use, image')) {
    if (unseen(n, top)) continue;
    const m = n.getCTM();
    if (!m) continue;
    const b = boxIn(n, m), w = b[2] - b[0], h = b[3] - b[1];
    if ((!w && !h) || w > 60 || h > 60) continue;
    const cs = getComputedStyle(n);
    if (n instanceof SVGGeometryElement && cs.fill === 'none') { if (cs.stroke !== 'none') inkAlong(n, m, cs, ink); }
    else if (w && h) bx.push(b);
  }
  G.cities.selectAll<SVGTextElement, unknown>('text').each(function () {
    const m = this.getCTM();
    if (!m) return;
    // u: px cho một đơn vị chữ của nhãn (dấu sự kiện cùng cỡ): mọi ngưỡng tính theo cỡ nhãn, như nhau trên điện thoại và
    // máy tính bảng. Khung chữ bỏ dải 3 đơn vị phía chấm thành phố và khoảng trống trên, dưới: dấu đặt đúng chấm thành phố
    // chạm vào khung chữ mà không che chữ nào
    const t = boxIn(this, m), u = Math.hypot(m.a, m.b) || 1, e = 3 * u;
    if (this.getAttribute('text-anchor') === 'end') t[2] -= e; else t[0] += e;
    t[1] += 1.5 * u; t[3] -= 1.5 * u;
    // hình tô đặc: chồng lên chữ quá 3 đơn vị mỗi chiều (không phải chỉ chạm mép); nét: có điểm mực nằm trong khung chữ
    const hit = bx.some(b => Math.min(t[2], b[2]) - Math.max(t[0], b[0]) > e && Math.min(t[3], b[3]) - Math.max(t[1], b[1]) > e)
      || ink.some(([x, y, w]) => x > t[0] - w + u && x < t[2] + w - u && y > t[1] - w + u && y < t[3] + w - u);
    put(this, 'opacity', hit ? 0 : null);
  });
}

/* ---------- tour focus ---------- */
const featCache = new Map<string, Feature<Geometry> | null>();
function featOf(v: HistEvent): Feature<Geometry> | null {
  if (!featCache.has(v.id)) {
    featCache.set(v.id, G.provs.find(f => d3.geoContains(f, v.l)) || [G.laF, G.khF].find(f => d3.geoContains(f, v.l)) || null);
  }
  return featCache.get(v.id)!;
}

let hlId: string | null = null;
/** Spotlight + province highlight + callout for the event a tour is showing. */
function highlight(): void {
  const v = isTouring() ? rt.focusEv : null;
  if (!v) {
    if (hlId !== null) {
      // vùng sáng mờ dần rồi tắt hẳn (không còn lớp phủ vô hình phải vẽ)
      G.spot.interrupt().transition().duration(calm.matches ? 0 : 600).attr('opacity', 0).on('end', () => { if (hlId === null) G.spot.style('display', 'none'); });
      G.hl.attr('d', null); G.call.selectAll('*').remove(); hlId = null;
      labelsSoon(); // mũi chỉ của khung tên sự kiện đã gỡ
    }
    return;
  }
  if (hlId === v.id) return;
  const was = hlId !== null;
  hlId = v.id;
  const p = proj(v.l)!;
  G.spotC.attr('cx', p[0]).attr('cy', p[1]);
  const sp = G.spot.interrupt().style('display', null);
  if (!was) sp.attr('opacity', 0);
  sp.transition().duration(calm.matches ? 0 : 600).attr('opacity', S.theme === 'night' ? 0.62 : 0.55);
  const f = featOf(v);
  // quầng sáng (bộ lọc làm mờ) quanh tỉnh đang kể: chỉ ở mức hiệu ứng đủ
  G.hl.attr('d', f ? path(f) : null).attr('filter', S.theme === 'night' && quality() >= 2 ? 'url(#glow)' : null);
  G.call.selectAll('*').remove();
  const g = G.call.append('g').attr('class', 'co').datum<Pt>({ p });
  // tít dài (8 / 42 sự kiện): hai dòng, gãy ở chỗ cách giữa gần nhất (không cắt "…Cách mạn…" giữa chữ); khung cao thêm
  // một dòng về phía trên, mũi chỉ giữ nguyên chỗ
  const ws = v.t.split(' ');
  let cut = 0;
  if (v.t.length > 34) for (let i = 1, best = Infinity; i < ws.length; i++) { const d = Math.abs(ws.slice(0, i).join(' ').length - v.t.length / 2); if (d < best) { best = d; cut = i; } }
  const lines = cut ? [ws.slice(0, cut).join(' '), ws.slice(cut).join(' ')] : [v.t], up = (lines.length - 1) * 14;
  // nhãn chú dẫn như trên bản đồ in: khung vuông, dòng loại · năm bằng chữ hoa giãn cùng họ chữ thân bài
  const bx = g.append('rect').attr('rx', 1.5).style('fill', 'var(--paper)').style('stroke', 'var(--acc)').attr('stroke-width', 1.2);
  const t1 = g.append('text').attr('text-anchor', 'middle').attr('y', -38 - up).style('font-family', 'var(--serif)').attr('font-weight', 500)
    .attr('font-size', 9).attr('letter-spacing', 1.3).style('fill', 'var(--acc)').text((v.diary ? 'NHẬT KÝ · ' : v.k.toUpperCase() + ' · ') + v.y);
  const t2 = g.append('text').attr('text-anchor', 'middle').attr('y', -24 - up).style('font-family', 'var(--disp)').attr('font-weight', 700)
    .attr('font-size', 13).style('fill', 'var(--ink)');
  lines.forEach((l, i) => t2.append('tspan').attr('x', 0).attr('dy', i ? 14 : 0).text(l));
  const tw = t2.selectAll<SVGTSpanElement, unknown>('tspan').nodes().map(n => n.getComputedTextLength());
  const w = Math.max(t1.node()!.getComputedTextLength(), ...tw) + 20;
  bx.attr('x', -w / 2).attr('y', -52 - up).attr('width', w).attr('height', 36 + up);
  g.append('path').attr('d', 'M-5,-16 L0,-10 L5,-16Z').style('fill', 'var(--acc)');
  g.style('opacity', 0).transition().delay(500).duration(400).style('opacity', 1);
}

/** Số lần khung nhìn của bản đồ đã đổi (bay, kéo, chụm): scene.ts đọc lại vị trí trên màn hình của cảnh khi số này đổi. */
let zgen = 0;
export const zoomGen = (): number => zgen;

/** Lớp hiệu ứng cho cảnh động (scene.ts): nhóm SVG trong lớp zoom, phép chiếu, hệ số zoom hiện tại, defs. */
export function fxHost(): { g: SVGGElement; defs: SVGDefsElement; proj: (l: [number, number]) => [number, number]; k: () => number; ppu: () => number; view: () => [number, number, number, number] } | null {
  if (!ready) return null;
  // k: chia cho k để nét / chữ giữ cỡ cố định; ppu: px màn hình cho một đơn vị chiếu ở mức zoom hiện tại
  return { g: G.fx.node()!, defs: G.fxdefs.node()!, proj: l => proj(l) as [number, number], k: () => (G.k || 1) / G.f, ppu: () => (G.k || 1) * (G.px || 1),
    // phần bản đồ đang thấy trong khung, theo đơn vị chiếu (trái, trên, phải, dưới)
    view: () => { const n = G.svg.node()!, vb = n.viewBox.baseVal, t = d3.zoomTransform(n); return [(vb.x - t.x) / t.k, (vb.y - t.y) / t.k, (vb.x + (vb.width || W) - t.x) / t.k, (vb.y + (vb.height || H) - t.y) / t.k]; } };
}

/** Zoom level that frames the province (or Laos/Cambodia) containing the event. */
export function zoomK(v: HistEvent): number {
  if (!ready) return 3;
  const f = featOf(v);
  if (!f) return 3;
  const b = path.bounds(f), w = b[1][0] - b[0][0], hh = b[1][1] - b[0][1];
  return Math.max(2.4, Math.min(5, 0.55 * Math.min(W / Math.max(w, 1), H / Math.max(hh, 1))));
}

/** Fly so every point (lon/lat) is in view, at most at scale kMax (cảnh động có mũi tiến quân trải rộng). */
/** Mức thu nhỏ nhất (dưới 1 = nhỏ hơn khung, để trọn hải trình dài trên điện thoại). */
const K_MIN = 0.7;

/** Bay tới khung vừa mọi điểm `pts`, chừa nhãn trên, thanh tour dưới và thêm `padBot` px (phụ đề chân hình của cảnh). */
export function zoomFit(pts: [number, number][], kMax: number, ms?: number, padBot = 0, padTop = 0): void {
  if (!ready || !pts.length) return;
  const n = G.svg.node()!, vb = n.viewBox.baseVal, vw = vb.width || W, px = n.clientWidth / vw || 1;
  // phần bản đồ bị che (px màn hình): nhãn dân số / tiêu đề ở trên, thanh tour ở dưới; khung vừa dải còn lại
  // đo theo bố cục (offsetTop), không theo getBoundingClientRect: thanh tour vừa gắn còn đang trượt lên (translateY 40 px)
  const wrap = document.getElementById('mapwrap'), bar = document.getElementById('replb') || document.getElementById('tourb');
  const top = Math.max(44, padTop), bot = (bar && wrap ? Math.max(0, wrap.clientHeight - bar.offsetTop) : 0) + 8 + padBot;
  const vh = Math.max(60, (vb.height || H) - (top + bot) / px);
  const xy = pts.map(l => proj(l)!), xs = xy.map(p => p[0]), ys = xy.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const bw = Math.max(1, (x1 - x0) * 1.3), bh = Math.max(1, (y1 - y0) * 1.35);
  // < 1 khi đường đi dài hơn khung (hải trình Bắc – Nam trên điện thoại): thu nhỏ cả bản đồ cho trọn đường
  const k = Math.max(K_MIN, Math.min(kMax, vw / bw, vh / bh));
  const cy = (y0 + y1) / 2 + (bot - top) / 2 / px / k;
  const t = d3.zoomIdentity.translate(W / 2, H / 2).scale(k).translate(-(x0 + x1) / 2, -cy);
  fly(t, ms || 1200);
}

/** Bay tới phép biến đổi `t`; giảm chuyển động: đặt ngay, không bay. */
function fly(t: d3.ZoomTransform, ms: number): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { G.svg.interrupt().call(G.zoom.transform, t); return; }
  // không đo khung hình lúc bay (ui/quality.ts): gợn sóng, nét cổ đã tạm tắt trong lúc bay, bớt hiệu ứng không làm bay nhanh hơn
  G.svg.transition().duration(ms).ease(d3.easeCubicInOut).call(G.zoom.transform, t);
}

/** Số lần người dùng tự dời bản đồ (kéo, chụm, cuộn, nút zoom): trang nhật ký trên máy tính bảng chỉ đưa bản đồ về chỗ
    cũ khi người dùng chưa tự dời nó trong lúc đọc. */
let userMoves = 0;
export const mapMoves = (): number => userMoves;
/** Chỗ bản đồ đang nhìn [x, y, k], và bay về một chỗ đã nhớ. */
export const mapView = (): [number, number, number] | null => { if (!ready) return null; const t = d3.zoomTransform(G.svg.node()!); return [t.x, t.y, t.k]; };
export function flyView(v: [number, number, number], ms = 900): void { if (ready) fly(d3.zoomIdentity.translate(v[0], v[1]).scale(v[2]), ms); }

/** Fly to a lon/lat at scale k, or back to the overview when `l` is null. */
export function zoomTo(l: [number, number] | null, k = 1, ms?: number): void {
  if (!ready) return;
  if (!l) { fly(d3.zoomIdentity, ms || 900); return; }
  const p = proj(l)!;
  fly(d3.zoomIdentity.translate(W / 2, H / 2).scale(k).translate(-p[0], -p[1]), ms || 1200);
}

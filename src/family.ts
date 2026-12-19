// Người trong nhà: mỗi đời một người gánh vác có tên, tuổi, năm sinh năm mất, người bạn đời, một người con thứ.
// Sinh ra từ họ và quê lúc bắt đầu (không lưu thêm gì vào bản lưu: cùng họ, cùng quê thì cùng những con người ấy), nên
// bản lưu cũ mở ra cũng có người. Đây là nhân vật của trò chơi, không phải nhân vật lịch sử: tên đặt theo lối đặt tên
// từng thời (chữ lót theo đời, tên một chữ), không trùng người thật có chủ ý.
import { S, familyName } from './state';
import { ERAS } from './data';

export interface Kin {
  /** Đời thứ mấy (1 – 6: người gánh vác ở sáu điểm rẽ; 7: người đang sống năm 2026). */
  gen: number;
  /** Tên gọi (một chữ): "Khiêm". */
  given: string;
  /** Họ và tên: "Trần Văn Khiêm" (họ theo tên dòng họ vào năm người ấy sinh). */
  full: string;
  born: number;
  /** Năm mất; đời 6, đời 7 còn sống năm 2026 thì undefined. */
  died?: number;
  /** Người bạn đời: "Lê Thị Nhàn". */
  wife: string;
  /** Người con thứ (đi xa, viết nhật ký): tên gọi. */
  second: string;
  /** Ngày giỗ âm lịch: "12 tháng Chạp". */
  gio: string;
}

const MID: string[][] = [
  ['Văn', 'Đình', 'Hữu', 'Quang', 'Minh', 'Gia', 'Bảo'],
  ['Văn', 'Trọng', 'Đức', 'Xuân', 'Thế', 'Quốc', 'Anh'],
  ['Hữu', 'Văn', 'Ngọc', 'Công', 'Đình', 'Minh', 'Khánh'],
  ['Văn', 'Bá', 'Duy', 'Đăng', 'Thanh', 'Hoàng', 'Nhật'],
];
const GIVEN: string[][] = [
  ['Khiêm', 'Nghị', 'Túc', 'Cẩn', 'Thận', 'Đạt', 'Thuật', 'Ích', 'Trứ', 'Hành'],
  ['Lộc', 'Thịnh', 'Khang', 'Trí', 'Tín', 'Tường', 'Điền', 'Ngạn', 'Phúc', 'Nhân'],
  ['Quý', 'Toản', 'Bảo', 'Chương', 'Hoè', 'Thụ', 'Giáp', 'Kỳ', 'Lân', 'Xuân'],
  ['Thắng', 'Kiên', 'Vinh', 'Hoà', 'Bình', 'Sơn', 'Hải', 'Thành', 'Trung', 'Quang'],
  ['Hùng', 'Dũng', 'Cường', 'Tâm', 'Đức', 'Long', 'Phong', 'Nam', 'Việt', 'Minh'],
  ['Tuấn', 'Hưng', 'Khoa', 'Toàn', 'Thái', 'Lâm', 'Thanh', 'Hiển', 'Lập', 'Định'],
  ['Huy', 'Khánh', 'Duy', 'Quân', 'Tùng', 'Hiếu', 'Đăng', 'Phúc', 'An', 'Khôi'],
];
const SECOND: string[][] = [
  ['Cang', 'Tuệ', 'Mẫn', 'Thuần', 'Hậu'], ['Toại', 'Chí', 'Lương', 'Nghĩa', 'Cần'], ['Viên', 'Thảo', 'Hạc', 'Đồng', 'Lễ'],
  ['Chiến', 'Thông', 'Lợi', 'Đạo', 'Bền'], ['Hiệp', 'Thuận', 'Trường', 'Khải', 'Lực'], ['Hậu', 'Nghĩa', 'Phương', 'Vũ', 'Tài'], ['Bách', 'Nguyên', 'Kiệt', 'Trí', 'Vinh'],
];
const WIFE: string[][] = [
  ['Nhàn', 'Lựu', 'Hiền', 'Thìn', 'Mận'], ['Cúc', 'Sâm', 'Tý', 'Nguyệt', 'Đào'], ['Thảo', 'Chắt', 'Lụa', 'Tơ', 'Nhài'],
  ['Lan', 'Hạnh', 'Thu', 'Liên', 'Bích'], ['Hương', 'Mai', 'Phương', 'Tuyết', 'Vân'], ['Ngọc', 'Hà', 'Thuỷ', 'Yến', 'Loan'], ['Trang', 'Linh', 'Thư', 'My', 'Chi'],
];
const WHO = ['Lê', 'Phạm', 'Vũ', 'Đỗ', 'Hoàng', 'Bùi', 'Đặng', 'Ngô', 'Dương', 'Lý', 'Trần', 'Nguyễn', 'Phan', 'Đinh'];
const THANG = ['Giêng', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Một', 'Chạp'];
/** Năm sinh của người gánh vác mỗi đời: ngoài hai mươi, ba mươi tuổi ở điểm rẽ của mình; đời 7 là người đang sống. */
const BORN = [1825, 1852, 1886, 1908, 1930, 1952, 1980];

/** FNV-1a rồi xoay: số nguyên không âm ổn định theo chuỗi. */
function hash(t: string): number { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193); } return h >>> 0; }
const bare = (n: string) => n.replace(/^Họ\s+/, '');
/** Tên dòng họ vào năm y (trước mọi lần đổi họ sau năm ấy). */
function nameAt(y: number): string {
  let n = S.names.length ? S.names[0].from : familyName();
  for (const r of S.names) if (r.y <= y) n = r.to;
  return bare(n);
}
let memo: { key: string; kin: Kin[] } | null = null;
/** Bảy đời người của dòng họ này. */
export function kin(): Kin[] {
  const first = bare(S.names.length ? S.names[0].from : familyName()), key = `${first}|${S.home}|${S.names.length}|${S.name}`;
  if (memo?.key === key) return memo.kin;
  const seed = hash(`${first}|${S.home}`), pick = <T,>(a: T[], salt: number): T => a[(seed >>> salt) % a.length], mids = pick(MID, 3);
  const out: Kin[] = [];
  let off = seed % 7;
  for (let g = 0; g < 7; g++) {
    const born = BORN[g] + ((seed >>> (g + 5)) % 5) - 2, life = 58 + ((seed >>> (g * 3 + 2)) % 21), died = born + life;
    const ho = nameAt(born), two = /\s/.test(ho); // họ kép (Tôn Thất, Nguyễn Phúc): không thêm chữ lót
    let given = GIVEN[g][(off + g * 3) % GIVEN[g].length];
    if (ho.split(' ').pop() === given) given = GIVEN[g][(off + g * 3 + 1) % GIVEN[g].length];
    const who = WHO.filter(w => w !== ho.split(' ')[0]);
    out.push({
      gen: g + 1, given, full: `${ho} ${two ? '' : mids[g] + ' '}${given}`, born, ...(g < 5 && died < 2026 ? { died } : {}), // đời 6, đời 7 còn sống năm 2026
      wife: `${who[(seed >>> (g + 9)) % who.length]} Thị ${WIFE[g][(seed >>> (g * 2 + 1)) % WIFE[g].length]}`,
      second: SECOND[g][(seed >>> (g + 13)) % SECOND[g].length],
      gio: `${1 + ((seed >>> (g + 4)) % 28)} tháng ${THANG[(seed >>> (g * 2 + 6)) % 12]}`,
    });
    off += 1;
  }
  // người đời sau không mất trước khi tới lượt gánh vác; cha không mất trước khi con ra đời
  for (let g = 0; g < 6; g++) { const k = out[g], turn = ERAS[g]?.cy ?? 0; if (k.died !== undefined && k.died <= turn + 3) k.died = turn + 4 + (seed >>> g) % 9; }
  memo = { key, kin: out };
  return out;
}
/** Người gánh vác đời thứ n (1 – 7). */
export const head = (n: number): Kin => kin()[Math.max(1, Math.min(7, n)) - 1];
/** "ông Khiêm" / "cụ Khiêm" (đã mất từ lâu so với năm y). */
export const ong = (k: Kin, y?: number): string => `${y !== undefined && k.died !== undefined && y - k.died > 25 ? 'cụ' : 'ông'} ${k.given}`;
/** Tuổi của người ấy vào năm y. */
export const age = (k: Kin, y: number): number => y - k.born;
/** "1825 – 1889" / "sinh 1952". */
export const span = (k: Kin): string => (k.died !== undefined ? `${k.born} – ${k.died}` : `sinh ${k.born}`);

/** Lời dặn người gánh vác để lại cho đời sau, theo hướng đời ấy đã chọn (lời của trò chơi, không phải lời nhân vật lịch sử). */
export const DAN: Record<string, string> = {
  chien: 'Đất của ông cha, mất một tấc cũng là mất.', canhtan: 'Học lấy cái mới, nhưng đừng bán ruộng.', hoa: 'Giữ lấy người; còn người thì còn họ.',
  canvuong: 'Thua cũng phải đánh, để con cháu khỏi hổ thẹn.', dongdu: 'Muốn cứu nhà thì phải đi xa mà học.', duytan: 'Dạy cho con cháu biết chữ trước đã.',
  cs: 'Người cày phải có ruộng.', qdd: 'Nước mất thì nhà cũng chẳng yên.', laphien: 'Ở đời phải biết thời thế mà nuôi được con.',
  vm: 'Độc lập rồi, đừng để mất lần nữa.', qg: 'Việc nước nên làm từng bước, đừng đổ máu thêm.', tl: 'Giữ lấy làng; ai đi rồi cũng cần một chỗ để về.',
  bac: 'Nước rồi sẽ liền một dải.', nam: 'Ở đâu cũng được, miễn là được sống theo ý mình.', thuba: 'Đừng để anh em trong nhà bắn nhau.',
  baocap: 'Khó thì cùng khó, đừng bỏ nhau.', doimoi: 'Phải làm ăn khác đi thì con cháu mới ngẩng đầu lên được.', radi: 'Đi để các con có ngày mai; đừng quên mình họ gì.',
};
/** Lời người vợ nói với các con lúc khép một đời, theo hướng đời ấy đã chọn: thường là mặt bên kia của lời dặn. */
export const BA: Record<string, string> = {
  chien: 'Ông giữ đất, còn tôi giữ các con; đừng ai bảo các con chỉ được chọn một.', canhtan: 'Sách ông để lại thì đọc, nhưng bữa cơm vẫn phải có người cấy.', hoa: 'Người ta chê nhà mình nhún; nhà mình thì còn đủ mặt quanh mâm.',
  canvuong: 'Ông lên núi mấy năm, tôi đếm từng vụ lúa ở nhà.', dongdu: 'Đi xa thì nhớ viết thư; mẹ không biết chữ thì nhờ người đọc.', duytan: 'Con gái cũng cho đi học, kẻo sau này lại phải nhờ người đọc thư.',
  cs: 'Đêm nào có người gõ cửa, tôi cũng dậy nấu cơm, không hỏi tên.', qdd: 'Áo ông tôi vẫn giặt phơi, dù không biết ông còn mặc được nữa không.', laphien: 'Lương ông nuôi được cả nhà; lời ra tiếng vào thì tôi nghe thay.',
  vm: 'Ông đi chín năm, tôi đếm từng vụ.', qg: 'Ở với ai thì cũng phải có gạo trong vại.', tl: 'Làng còn thì chợ còn; chợ còn thì các con không đói.',
  bac: 'Nhà chia hai miền thì tôi nhớ cả hai; ngày nào hết giới tuyến, ngày ấy tôi làm cơm.', nam: 'Bỏ lại cái gì cũng tiếc, chỉ có các con là mang theo đủ.', thuba: 'Tôi chỉ xin một điều: đừng đứa nào chĩa súng vào đứa nào.',
  baocap: 'Gạo ít thì nấu loãng, chứ đừng nấu riêng.', doimoi: 'Làm ăn được thì nhớ những năm ăn bo bo.', radi: 'Mang theo bát hương, còn nhà thì để lại.',
};
const DOI = ['nhất', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy'];
/** "đời thứ hai" */
export const doiThu = (n: number): string => `đời thứ ${DOI[n - 1] || n}`;
/** Ai là "bạn" ở điểm rẽ n, năm y: "Năm 1885, bạn là Trần Đình Lộc, 33 tuổi, con ông Khiêm; đời thứ hai của họ Trần gánh việc nhà." */
export function youAre(n: number, y: number): string {
  const k = head(n), p = n > 1 ? head(n - 1) : null;
  return `Năm ${y}, bạn là ${k.full}, ${age(k, y)} tuổi${p ? `, con ${ong(p)}` : ''}: người gánh việc nhà ${doiThu(n)}. Vợ là bà ${k.wife}.`;
}
/** Khép đời thứ n vào năm y (năm đời sau nhận việc): người ấy mất hay giao việc, ai nối. */
export function handOver(n: number, y: number, pick?: string): { name: string; years: string; line: string; dan: string; ba: string; wife: string } {
  const k = head(n), nx = head(n + 1), gone = k.died !== undefined && k.died <= y;
  const line = gone
    ? `${cap(ong(k))} mất năm ${k.died}, thọ ${k.died! - k.born} tuổi; giỗ ngày ${k.gio} âm lịch. Con trai là ${nx.full}, ${age(nx, y)} tuổi, nối việc nhà.`
    : `${cap(ong(k))}, ${age(k, y)} tuổi, giao việc nhà cho con trai là ${nx.full}, ${age(nx, y)} tuổi.`;
  return { name: k.full, years: gone ? span(k) : `sinh ${k.born}`, line, dan: (pick && DAN[pick]) || '', ba: (pick && BA[pick]) || '', wife: k.wife };
}
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Câu kết cục của một lựa chọn có kể người trong nhà không về (cùng những chữ scripts/lint-content.ts bắt). */
const LOSS = /không về|không tới (bờ|nơi)|bỏ mạng|tử trận|hy sinh|hi sinh|thiệt mạng|mất tích|báo tử|bị chém|xử bắn|chết/i;
const YOUNG = ['Cang', 'Tuệ', 'Mẫn', 'Thuần', 'Hậu', 'Toại', 'Chí', 'Lương', 'Nghĩa', 'Cần', 'Viên', 'Hạc', 'Đồng', 'Lễ', 'Chiến', 'Thông', 'Lợi', 'Bền', 'Hiệp', 'Thuận', 'Trường', 'Khải', 'Lực', 'Vũ', 'Tài'];
const GIRL = ['Hạnh', 'Nhài', 'Sen', 'Lụa', 'Tơ', 'Mơ', 'Thơm', 'Bé', 'Út', 'Liên'];
/** Người trong nhà không về sau một lựa chọn: tên, tuổi, là ai với người gánh vác đời ấy. Sinh từ khoá thẻ và dòng họ
    (không lưu thêm): cùng ván thì cùng những cái tên, ở thẻ, ở mùa màng, trên bàn thờ. Rỗng nếu câu kết không kể mất người
    hay lựa chọn không tốn nhân đinh. */
export function lostOn(id: string, y: number, gen: number, d: number | undefined, out: string): { name: string; age: number; rel: string }[] {
  if (!d || d >= 0 || !LOSS.test(out)) return [];
  const n = /ba người/i.test(out) ? 3 : /hai (người|đứa|anh em)/i.test(out) ? 2 : 1, k = head(gen), h = hash(`${id}|${k.full}`), ho = k.full.split(' ')[0];
  const RELS = age(k, y) > 42 ? ['con trai thứ', 'cháu gọi bằng bác', 'con trai út'] : ['em trai', 'em họ', 'cháu gọi bằng chú'];
  return Array.from({ length: n }, (_, i) => {
    const girl = /con gái|đứa nhỏ|bé gái/i.test(out) && i === n - 1, pool = girl ? GIRL : YOUNG;
    return { name: `${ho} ${girl ? 'Thị ' : ''}${pool[(h + i * 7) % pool.length]}`, age: 16 + ((h >>> (i * 3 + 2)) % 14), rel: girl ? `con gái ${ong(k)}` : `${RELS[(h >>> i) % RELS.length]} ${ong(k)}` };
  });
}

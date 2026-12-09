/* Chế độ Chơi: thẻ ứng xử của dòng họ cho từng sự kiện lịch sử.
   Mỗi thẻ: [id sự kiện, phạm vi, các lựa chọn]. Phạm vi 'all' = cả nước phải quyết định;
   danh sách vùng (B, T1, T2, QT, NE, NW) = bắt buộc nếu quê ở đó, còn lại là tuỳ chọn; '' = luôn tuỳ chọn.
   Lựa chọn: [nhãn, mô tả, hiệu ứng, kết cục, cờ?, dấu?]; cờ (endings.ts) đánh dấu việc lớn mà kết cục dòng họ cần biết; dấu
   là tên cố định của lựa chọn cho biến cố hệ quả về sau (cards2.ts SpecialWhen.after): dấu đi theo lựa chọn, nên dời
   lựa chọn hay thêm bộ theo vùng không làm hệ quả gắn nhầm. Hiệu ứng: g lúa gạo · d nhân đinh · b bạc · u uy tín;
   quan hệ: tr triều đình · ph Pháp · nh Nhật · vm Việt Minh/VNDCCH · qg Quốc gia/VNCH · my Mỹ · nn Nhà nước sau 1976 · lg làng xóm.
   Số liệu là ước lệ của trò chơi, không phải sử liệu. */
import { GONE, type Flag } from './endings';

export type Fx = Partial<Record<'g' | 'd' | 'b' | 'u' | 'tr' | 'ph' | 'nh' | 'vm' | 'qg' | 'my' | 'nn' | 'lg', number>>;
export type Choice = [string, string, Fx, string, Flag?, string?];
export type Card = [string, string, Choice[]];

export const CARDS: Card[] = [
  ['dn58', 'T2', [
    ['Góp lương cho đồn Liên Trì', 'Chở gạo và trâu ra tiền tuyến của Nguyễn Tri Phương.', { g: -12, u: 4, tr: 10, ph: -8 }, 'Quan trấn thủ ghi tên dòng họ vào sổ công. Vựa lúa vơi một nửa.'],
    ['Đưa cả họ lên núi tránh pháo', 'Bỏ ruộng ven biển, tạm lánh vào vùng cao.', { g: -6, d: 2, lg: -4 }, 'Không ai chết vì đạn pháo, nhưng làng xóm xì xào về nhà "bỏ chạy trước".'],
    ['Giữ ruộng, chờ xem', 'Ở lại làm mùa, không theo bên nào.', { b: 3, u: -3 }, 'Vụ mùa vẫn gặt được. Những người lính qua làng nhìn dòng họ bằng ánh mắt lạ.'],
  ]],
  ['gd59', 'NE', [
    ['Chạy khỏi Gia Định', 'Gom của cải, đưa người về quê ngoại.', { g: -8, b: -5, d: 3 }, 'Thành cháy ba ngày sau lưng. Dòng họ mất kho thóc nhưng còn đủ người.'],
    ['Bán gạo cho quân Pháp', 'Thuyền Pháp thiếu lương, trả bằng bạc.', { b: 14, u: -10, ph: 10, tr: -12, lg: -8 }, 'Bạc đầy rương, nhưng người làng gọi dòng họ là "kẻ bán gạo cho Tây".', undefined, 'banGao59'],
    ['Tiếp tế cho quân triều đình', 'Đưa thóc vào đại đồn đang xây.', { g: -10, u: 4, tr: 10, ph: -6 }, 'Thóc của dòng họ đắp vào luỹ Chí Hoà.'],
  ]],
  ['cd61', 'NE', [
    ['Gửi trai tráng vào đồn', 'Con cháu cầm giáo giữ luỹ với Nguyễn Tri Phương.', { d: -6, tr: 4, ph: -10 }, 'Đồn vỡ. Hai người không về. Cả họ để tang; mùa ấy ruộng thiếu người cày.'],
    ['Giấu lương, đóng cổng làng', 'Không cho bên nào lấy thóc.', { g: -3, lg: 4, tr: -3 }, 'Lính thua chạy qua làng không ai mở cổng. Thóc còn, nhưng lòng áy náy.'],
  ]],
  ['nt61', 'NE,NW', [
    ['Cho nghĩa quân mượn ghe', 'Ghe của họ chở người của Nguyễn Trung Trực.', { b: -4, u: 5, tr: 5, ph: -10 }, 'Tàu Espérance cháy trên sông. Pháp lùng ghe lạ khắp vùng, dòng họ phải đục chìm hai chiếc.'],
    ['Không dính dáng', 'Chuyện sông nước để người sông nước lo.', { u: -2 }, 'Đêm đó cả làng nghe tiếng nổ. Dòng họ im lặng.'],
  ]],
  ['nt62', 'all', [
    ['Ở lại ba tỉnh miền Đông', 'Chấp nhận sống dưới quyền Pháp để giữ ruộng.', { g: 4, ph: 6, tr: -6, u: -4 }, 'Ruộng còn nguyên, nhưng phải nộp thuế cho quan Tây.'],
    ['Dời sang miền Tây theo triều đình', 'Bỏ đất nhượng, về vùng còn thuộc Đại Nam.', { g: -10, b: -6, u: 4, tr: 8 }, 'Mất đất tổ, nhưng không làm dân thuộc địa.'],
    ['Than khóc rồi nộp thuế', 'Làm lễ cáo tổ tiên, rồi sống tiếp.', { lg: 3 }, 'Ruộng vẫn cày. Chuyện hiệp ước thành câu chuyện kể bên bếp.'],
  ]],
  ['kh63', '', [
    ['Mở đường buôn lên Nam Vang', 'Theo thương lái Hoa kiều đi Campuchia.', { b: 8, g: -2, ph: 3 }, 'Đường buôn mở, bạc về đều. Dòng họ bắt đầu biết tiếng Khmer.'],
    ['Không quan tâm', 'Chuyện bên kia biên giới.', {}, 'Tin tức đến làng trễ nửa năm.'],
  ]],
  ['td64', 'NE', [
    ['Che giấu nghĩa quân tan rã', 'Nuôi giấu mấy người lính của Trương Định.', { g: -6, d: 2, u: 6, ph: -10, lg: 5 }, 'Ba người lính sau này thành rể, thành bạn của dòng họ.', undefined, 'giauNghiaQuan64'],
    ['Giao nộp để yên thân', 'Chỉ chỗ cho quan Pháp.', { b: 6, u: -12, ph: 8, lg: -15 }, 'Pháp thưởng bạc. Làng không ai mời dòng họ đi đám nữa.'],
    ['Đóng cửa, không biết gì', 'Mặc ai hỏi cũng lắc đầu.', { u: -2 }, 'Nghĩa quân tan vào ruộng. Dòng họ sống như chưa có gì.'],
  ]],
  ['vl67', 'NW', [
    ['Theo Phan Thanh Giản giao thành', 'Tin rằng giữ dân hơn giữ thành.', { g: 3, u: -3, ph: 5, tr: -3 }, 'Không đổ máu. Mấy năm sau con cháu phải học chữ Tây.'],
    ['Về rừng lập trại', 'Theo nghĩa quân rút vào Đồng Tháp Mười.', { g: -10, d: -3, ph: -15, tr: 4 }, 'Sốt rét lấy đi hai người. Những người còn lại theo nghĩa quân thêm mấy mùa nước rồi lần về làng.'],
  ]],
  ['hn73', 'B', [
    ['Giữ cổng thành với Nguyễn Tri Phương', 'Đưa người lên mặt thành.', { d: -4, tr: 4, ph: -8 }, 'Thành mất trong một buổi sáng. Những người sống sót kể chuyện đến già.'],
    ['Lánh ra ngoại thành', 'Đóng cửa hiệu buôn phố Hàng, chạy về quê.', { b: -6, d: 2 }, 'Hiệu buôn bị lính cướp sạch, nhưng người còn đủ.'],
    ['Bán hàng cho quân Garnier', 'Lính Pháp cần vải, muối, gạo.', { b: 10, u: -8, ph: 8, tr: -10 }, 'Garnier chết ở Cầu Giấy, Pháp rút. Người mua hàng của bạn không còn, danh tiếng cũng không.'],
  ]],
  ['gt74', 'all', [
    ['Xin làm việc cho toà sứ', 'Cho con học chữ Pháp để làm thông ngôn.', { b: 8, u: -5, ph: 10, tr: -5 }, 'Con trai thứ thành thông ngôn, lương bằng cả vụ lúa.', undefined, 'thongNgon74'],
    ['Giữ nếp nhà Nho', 'Con vẫn học chữ Hán đi thi.', { u: 3, tr: 5, b: -3 }, 'Hai khoa thi nữa còn mở. Dòng họ có người đỗ tú tài.', undefined, 'nhaNho74'],
  ]],
  ['hd82', 'B', [
    ['Theo Hoàng Diệu giữ thành', 'Người của họ lên thành lần nữa.', { d: -4, tr: 4, ph: -10 }, 'Hoàng Diệu tuẫn tiết. Dòng họ lập bàn thờ ông ở từ đường.'],
    ['Chạy về quê gốc', 'Rời Hà Nội trước khi thành mất.', { b: -5, g: -3 }, 'Phố phường tan hoang, nhưng dòng họ lại đông đủ ở quê.'],
  ]],
  ['ta83', 'T2', [
    ['Tản cư khỏi Thuận An', 'Dời nhà lên vùng gò.', { g: -5, d: 2 }, 'Pháo hạm bắn suốt ba ngày. Nhà cũ chỉ còn nền.'],
    ['Góp thuyền chở quân triều đình', 'Thuyền của họ chở lính ra đồn.', { b: -5, u: 4, tr: 8, ph: -8 }, 'Thuyền chìm hai chiếc. Triều đình ghi công mà không có tiền thưởng.'],
  ]],
  ['pt84', 'all', [
    ['Chấp nhận bảo hộ, giữ chức làng', 'Xin làm lý trưởng dưới chế độ mới.', { b: 6, u: 1, ph: 8, lg: 4, tr: -4 }, 'Dòng họ nắm sổ đinh sổ điền của làng suốt một đời.'],
    ['Từ quan, về dạy học', 'Không làm việc với người Pháp.', { b: -4, u: 6, tr: 6, ph: -6, lg: 5 }, 'Học trò kéo đến đầy sân. Nhà nghèo đi nhưng được kính.'],
  ]],
  ['cv85', 'all', [
    ['Hưởng ứng Chiếu Cần Vương', 'Bán ruộng mua gươm, lập đội nghĩa binh.', { g: -12, d: -6, b: -8, u: 11, tr: 15, ph: -20 }, 'Cả họ lên rừng. Tên dòng họ đi vào các bài vè Cần Vương.', undefined, 'theoCV85'],
    ['Góp tiền, không góp người', 'Gửi bạc cho nghĩa quân, giữ con cháu ở nhà.', { b: -10, u: 4, tr: 8, ph: -8 }, 'Quan Pháp nghi ngờ nhưng không có bằng chứng.'],
    ['Đứng ngoài', 'Chờ xem vua nào thắng.', { u: -5, lg: -5 }, 'Khi nghĩa quân về làng xin lương, dòng họ đóng cửa. Người làng nhớ điều đó.', undefined, 'dungNgoai85'],
  ]],
  ['tt85', 'B', [
    ['Bán gạo cho quân Thanh', 'Quân Thanh ở Lạng Sơn thiếu lương.', { b: 8, g: -8, ph: -5 }, 'Bạc nhận bằng nén. Sau hiệp ước, quân Thanh rút, nợ cũng đi theo.'],
    ['Tránh xa vùng chiến sự', 'Dọn ra khỏi đường quân đi.', { g: -4, d: 2 }, 'Làng cũ bị cả hai bên lấy lương, may mà người còn.'],
  ]],
  ['bd86', 'T1', [
    ['Tiếp tế cho căn cứ Ba Đình', 'Chở gạo qua đồng chiêm trũng ban đêm.', { g: -10, u: 7, tr: 8, ph: -15 }, 'Ba Đình giữ được thêm một mùa. Rồi Pháp đốt làng.'],
    ['Lánh sang phủ bên', 'Mang con cháu đi trước khi Pháp vây.', { g: -5, b: -3, d: 2 }, 'Làng thành tro, nhưng dòng họ còn đủ mặt.'],
  ]],
  ['ld87', '', [
    ['Cho con học trường Pháp – Việt', 'Đón trước thời thế mới.', { b: -5, u: -2, ph: 8 }, 'Hai mươi năm sau, con trai làm tham biện. Dòng họ đổi cả cách ăn mặc.'],
    ['Giữ trường làng chữ Nho', 'Thầy đồ vẫn ngồi chiếu giữa.', { u: 2, lg: 4, b: -2 }, 'Chữ Nho còn, nhưng bằng cấp dần vô dụng.'],
  ]],
  ['hn88', 'T1,T2', [
    ['Nuôi giấu người theo vua', 'Những người hộ giá tan tác tìm về.', { g: -6, u: 6, tr: 8, ph: -10 }, 'Một ông quan già mất trong nhà bạn, được chôn như người trong họ.'],
    ['Không mở cửa', 'Sợ liên luỵ.', { u: -4, lg: -3 }, 'Người gõ cửa đi tiếp trong đêm. Không ai biết ông ta ra sao.'],
  ]],
  ['la93', '', [
    ['Đi buôn muối lên Lào', 'Đường mới mở sang Mekong.', { b: 8, g: -2, d: -1 }, 'Một người bỏ mạng vì sốt rừng, nhưng muối bán được giá gấp ba.'],
    ['Không đi', 'Rừng Lào quá xa.', {}, 'Người khác làm giàu bằng con đường đó.'],
  ]],
  ['hk96', 'T1', [
    ['Chôn cất nghĩa quân', 'Đưa xác người của Phan Đình Phùng về an táng.', { b: -3, u: 7, lg: 8, ph: -8 }, 'Mộ không tên ở sau chùa. Mỗi rằm tháng bảy dòng họ thắp hương.'],
    ['Nộp vũ khí nghĩa quân để lập công', 'Giao súng tìm được cho đồn.', { b: 6, u: -12, ph: 8, lg: -12 }, 'Pháp cho làm phó lý. Làng gọi sau lưng là "phó lý súng".'],
  ]],
  ['dm02', 'all', [
    ['Mở hiệu buôn ở ga xe lửa', 'Đường sắt qua tỉnh, lập cửa hàng.', { b: 12, g: -4, ph: 5 }, 'Bạc từ khách tàu chảy về đều mỗi tháng.'],
    ['Nấu rượu lậu', 'Độc quyền rượu khiến giá đắt gấp bốn.', { b: 10, u: -4, ph: -10, lg: 6 }, 'Hai lần bị bắt, một lần mất cả nồi. Làng vẫn mua rượu của bạn.'],
    ['Chịu thuế, giữ ruộng', 'Nộp thuế muối, thuế thân như mọi người.', { g: -6, b: -4 }, 'Năm nào cũng thiếu một chút. Dòng họ gầy đi.'],
  ]],
  ['dd05', 'all', [
    ['Gửi con sang Nhật', 'Bán ruộng lo tiền đường cho một người đi Đông Du.', { g: -8, b: -12, d: -1, u: 7, ph: -12, nh: 8 }, 'Thư từ Tokyo về được hai năm rồi tắt. Năm 1909 cậu bị trục xuất, lưu lạc sang Xiêm.', undefined, 'dongDu05'],
    ['Góp tiền quỹ Duy Tân hội', 'Không cho con đi, nhưng góp bạc.', { b: -8, u: 4, ph: -6 }, 'Mật thám lập hồ sơ về dòng họ.'],
    ['Từ chối', 'Chuyện xuất dương quá mạo hiểm.', { u: -2 }, 'Người đến quyên tiền đi tay không.'],
  ]],
  ['dk07', 'B', [
    ['Cho con cháu học Nghĩa Thục', 'Học quốc ngữ, cắt tóc ngắn.', { b: -2, u: 4, ph: -5, lg: 3 }, 'Trường đóng cửa sau chín tháng, nhưng cả nhà đã biết đọc quốc ngữ.'],
    ['Giữ trường làng', 'Không tin "trường miễn phí".', { u: -1 }, 'Chậm hơn hàng xóm một thế hệ trong việc đọc báo.'],
  ]],
  ['ct08', 'T2', [
    ['Kéo về toà sứ đòi giảm thuế', 'Cả họ cùng dân làng xuống tỉnh.', { d: -2, u: 7, ph: -12, lg: 12 }, 'Hai người bị đày Côn Đảo. Làng từ đó gọi dòng họ là "họ biểu tình".'],
    ['Nộp đủ thuế, đứng ngoài', 'Không xuống tỉnh.', { b: -5, lg: -6 }, 'Thuế vẫn phải nộp, mà làng thì lạnh nhạt.'],
  ]],
  ['nq11', '', [
    ['Cho một người con đi làm tàu viễn dương', 'Theo gương người thanh niên ở bến Nhà Rồng.', { d: -1, b: 4, u: 2 }, 'Thư từ Marseille, rồi New York. Hai mươi năm sau mới về.'],
    ['Giữ con ở nhà', 'Biển rộng quá.', {}, 'Người ở lại làm ruộng.'],
  ]],
  ['yt13', 'B', [
    ['Che chở tàn quân Yên Thế', 'Giấu người của Đề Thám trong vườn.', { g: -5, u: 6, ph: -10, lg: 5 }, 'Pháp lục soát ba lần, không tìm thấy ai.'],
    ['Báo đồn', 'Lấy thưởng.', { b: 8, u: -15, ph: 8, lg: -15 }, 'Bạc thưởng đủ mua ba mẫu ruộng. Ba mẫu ruộng ấy không ai chịu cày thuê.'],
  ]],
  ['ww14', 'all', [
    ['Đi lính thợ sang Pháp', 'Một người con đăng lính thợ để có lương.', { d: -2, b: 10, u: 1, ph: 6 }, 'Năm 1919 về với chiếc đồng hồ và tiếng Pháp. Kể chuyện Marseille cả đời.', undefined, 'linhTho16'],
    ['Nộp tiền để khỏi đi', 'Lo lót để không bị bắt lính.', { b: -10 }, 'Người giữ được, bạc mất.'],
  ]],
  ['tn25', '', [
    ['Gửi con sang Quảng Châu', 'Theo lớp huấn luyện của Nguyễn Ái Quốc.', { d: -1, b: -1, g: -3, u: 4, vm: 15, ph: -10 }, 'Người ấy về nước năm 1928, mang theo tờ báo Thanh Niên và một cái tên khác.'],
    ['Không biết chuyện này', 'Tin đến làng rất muộn.', {}, 'Một người cháu họ xa đi mà không ai hay.'],
  ]],
  ['cs30', 'all', [
    ['Có người vào Đảng', 'Một người cháu được kết nạp.', { u: 3, vm: 20, ph: -15, tr: -5 }, 'Cháu đi biệt. Mật thám đến hỏi ba lần.', undefined, 'vaoDang30'],
    ['Giữ khoảng cách', 'Không muốn liên luỵ.', { vm: -5 }, 'Dòng họ không có tên trong hồ sơ Sở Liêm phóng.'],
  ]],
  ['yb30', 'B', [
    ['Có người trong Quốc dân đảng', 'Một người con theo Nguyễn Thái Học.', { d: -2, ph: -20 }, 'Người ấy bị chém ở Yên Bái. Dòng họ giữ tấm ảnh trong hộp gỗ.'],
    ['Đứng ngoài', 'Không tham gia.', {}, 'Tin tử hình về làng, cả họ im lặng.'],
  ]],
  ['xv30', 'T1', [
    ['Theo Xô viết, chia ruộng công', 'Dòng họ góp ruộng hương hoả vào quỹ làng.', { g: -10, u: 6, vm: 20, ph: -20, lg: 10 }, 'Pháp ném bom, bắt bớ. Ruộng hương hoả mất, uy tín trong làng lên.'],
    ['Giữ ruộng, báo quan', 'Sợ mất đất.', { g: 2, u: -10, ph: 10, vm: -25, lg: -15 }, 'Ruộng còn. Làng gọi dòng họ là "nhà tố cáo" suốt ba đời.'],
    ['Đi lánh ở Vinh', 'Tránh cả hai bên.', { b: -6, g: -4 }, 'Trở về khi yên, thấy ruộng bỏ hoang một mùa.'],
  ]],
  ['mt36', 'all', [
    ['Ra báo quốc ngữ', 'Mở tờ báo tỉnh, in tin Mặt trận Bình dân.', { b: -2, u: 6, vm: 6, ph: 3 }, 'Báo sống ba năm, đóng cửa năm 1939. Dòng họ có người biết viết.'],
    ['Mở hiệu buôn lớn', 'Thời làm ăn dễ.', { b: 12, g: 2 }, 'Hiệu buôn thành nhà mặt phố.'],
  ]],
  ['nh40', 'B', [
    ['Bán hàng cho quân Nhật', 'Nhật trả bằng tiền quân phiếu.', { b: 6, g: -6, nh: 10, ph: -5, lg: -4 }, 'Quân phiếu Nhật năm năm sau thành giấy lộn.'],
    ['Giấu thóc', 'Chôn thóc trong vườn.', { g: 4, nh: -8 }, 'Thóc chôn này cứu được cả họ năm 1945.', undefined, 'giauThoc40'],
  ]],
  ['nk40', 'NE,NW', [
    ['Theo khởi nghĩa', 'Người của họ cầm cờ đỏ sao vàng.', { d: -4, vm: 5, ph: -25 }, 'Pháp xử bắn hàng loạt. Cờ được giấu trong ống tre.'],
    ['Cho người trốn qua Miên', 'Giúp người của họ lánh sang Campuchia.', { b: -5, d: 1, vm: 5, ph: -8 }, 'Người về sau năm 1945, kể chuyện sông Mekong.'],
    ['Đóng cửa', 'Không ra khỏi làng.', { u: -3 }, 'Cuộc khởi nghĩa đi qua ngoài cửa.'],
  ]],
  ['vm41', 'all', [
    ['Lập cơ sở Việt Minh trong làng', 'Nhà thành nơi họp bí mật.', { g: -4, u: 4, vm: 20, ph: -12, nh: -8 }, 'Bốn năm sau, chính nhà này treo cờ đầu tiên của làng.', undefined, 'coSoVM41'],
    ['Theo dõi, chưa quyết', 'Chờ xem.', {}, 'Người Việt Minh đến rồi đi, hẹn gặp lại.', undefined, 'choVM41'],
  ]],
  ['ft41', '', [
    ['Đi lính thuỷ cho Pháp', 'Có lương, được đi Koh Chang.', { d: -1, b: 5, ph: 6 }, 'Về kể chuyện trận hải chiến đến cuối đời.'],
    ['Không', 'Chiến tranh của người khác.', {}, 'Tin thắng trận đọc trên báo.'],
  ]],
  ['vb44', '', [
    ['Gửi trai tráng vào đội Tuyên truyền', 'Một người con lên Cao Bằng.', { d: -1, u: 4, vm: 15, ph: -8 }, 'Người ấy sau này là sĩ quan, về làng với huân chương.'],
    ['Không', 'Rừng xa quá.', {}, 'Nghe chuyện 34 người qua đài, mười năm sau.'],
  ]],
  ['ng45', 'all', [
    ['Mở kho thóc cứu đói', 'Phát thóc cho làng, không bán.', { g: -20, u: 14, vm: 10, lg: 20 }, 'Không ai trong làng chết đói mùa đó. Tên dòng họ được ghi ở đình.', undefined, 'khoThoc45'],
    ['Bán thóc giá cao', 'Thóc giờ đắt hơn vàng.', { b: 25, g: -15, u: -25, lg: -25, vm: -15 }, 'Rương bạc đầy. Làng chôn người ngoài đồng, có nhà chết cả.', undefined, 'banThoc45'],
    ['Theo Việt Minh cướp chính quyền', 'Người của họ vào đoàn người kéo về tỉnh lỵ.', { d: -1, u: 8, vm: 25, qg: -10, lg: 8 }, 'Dòng họ có người trong uỷ ban nhân dân đầu tiên.', undefined, 'cuopCQ45'],
  ]],
  ['tq45', 'B,NE', [
    ['Bán gạo cho quân Trung Hoa', 'Quân Tưởng ở Bắc cần lương, trả bằng tiền quan kim.', { b: 6, g: -8, vm: -5 }, 'Tiền quan kim mất giá, gạo thì mất thật.'],
    ['Giấu gạo', 'Không giao dịch với lính nước ngoài.', { g: 2, lg: 3 }, 'Lính Tưởng lục soát hai lần, không thấy.'],
  ]],
  ['tk46', 'all', [
    ['Tản cư theo kháng chiến', 'Bỏ nhà ra vùng tự do.', { g: -12, d: -1, u: 7, vm: 20, ph: -20 }, 'Nhà bị đốt. Dòng họ sống bằng ruộng rẫy chín năm.'],
    ['Ở lại vùng tạm chiếm', 'Giữ nhà, giữ ruộng.', { g: 2, b: 4, vm: -12, ph: 8, qg: 5 }, 'Nhà còn, nhưng mỗi đêm nghe tiếng súng mà không biết nên mong ai thắng.'],
    ['Chia đôi họ', 'Một nhánh đi, một nhánh ở.', { g: -6, b: -2, d: -1, vm: 5, ph: 0 }, 'Hai nhánh gặp lại nhau ở hai phía chiến tuyến.', 'chiadoi46', 'chiaDoi46'],
  ]],
  ['tu46', '', [
    ['Tin vào Tạm ước', 'Mở lại buôn bán với người Pháp.', { b: 6, ph: 5, vm: -3 }, 'Ba tháng sau súng nổ, hàng hoá cháy sạch.'],
    ['Không tin', 'Chuẩn bị cho chiến tranh.', { g: 3, b: -3 }, 'Thóc chôn sẵn trước khi Hà Nội nổ súng.'],
  ]],
  ['vb47', 'B', [
    ['Che giấu cán bộ kháng chiến', 'Nhà thành trạm liên lạc.', { g: -5, u: 6, vm: 15, ph: -15 }, 'Pháp nhảy dù hụt. Trạm liên lạc còn hoạt động đến 1954.'],
    ['Không tham gia', 'Sợ máy bay.', { vm: -5 }, 'Bom rơi cách làng hai cây số.'],
  ]],
  ['el49', 'all', [
    ['Làm việc cho Quốc gia Việt Nam', 'Một người con vào làm công chức Bảo Đại.', { b: 10, u: 1, qg: 20, ph: 8, vm: -15 }, 'Lương tháng đều, nhưng trong họ bắt đầu chia hai lối.'],
    ['Từ chối, theo kháng chiến', 'Không làm với chính phủ do Pháp dựng.', { u: 4, vm: 12, qg: -15 }, 'Tên dòng họ trong sổ "bất hợp tác" của tỉnh.'],
    ['Giữ trung lập', 'Buôn bán với cả hai.', { b: 5, vm: -3, qg: -3 }, 'Ai cũng mua hàng, không ai tin.'],
  ]],
  ['bg50', 'B', [
    ['Đi dân công tiếp tế', 'Gánh gạo lên Đông Khê.', { g: -8, d: -1, u: 6, vm: 15 }, 'Đường số 4 khai thông. Hai người về với bằng khen.'],
    ['Ở lại làng', 'Không đi dân công.', { vm: -6 }, 'Uỷ ban xã nhắc tên dòng họ trong cuộc họp.'],
  ]],
  ['hb52', 'B', [
    ['Tản cư khỏi Hoà Bình', 'Pháp chiếm thị xã.', { g: -6, b: -3 }, 'Ba tháng sau về, nhà còn tường.'],
    ['Tiếp tế cho bộ đội', 'Gánh gạo qua rừng.', { g: -8, u: 4, vm: 12, ph: -10 }, 'Bộ đội thắng, Pháp rút.'],
  ]],
  ['dbp', 'all', [
    ['Đi dân công Điện Biên', 'Cả nhánh họ đẩy xe thồ lên Tây Bắc.', { g: -10, d: -2, b: -4, u: 11, vm: 20 }, 'Về với chiếc xe thồ đã mòn và câu chuyện kể suốt đời.'],
    ['Đóng thuế nông nghiệp', 'Nộp thóc theo quy định vùng tự do.', { g: -8, vm: 8 }, 'Thóc của dòng họ đi lên Điện Biên bằng xe của người khác.'],
    ['Ở vùng Pháp, không liên quan', 'Nghe tin qua đài.', { qg: 3, vm: -5 }, 'Ngày 7 tháng 5, cả phố im lặng.'],
  ]],
  // Genève với một nhà phía bắc vĩ tuyến 17: phản ứng trước hiệp định, không phải chọn nơi ở (điểm rẽ 5 hỏi điều đó, rồi
  // thẻ di cư 1954 hỏi có nhánh nào đi). Phía nam: VARIANT gnv.
  ['gnv', 'all', [
    ['Mừng hoà bình, đón bộ đội về', 'Treo cờ, đón những người lính trở về sau chín năm kháng chiến.', { u: 2, vm: 12, qg: -8, lg: 3 }, 'Cờ đỏ sao vàng treo khắp xóm. Người đi xem đoàn quân về tiếp quản kể chuyện mãi không hết.'],
    ['Ở lại, chờ tổng tuyển cử 1956', 'Hiệp định hẹn hai năm sau thống nhất bằng một cuộc tổng tuyển cử.', { lg: 3 }, 'Hai năm trôi qua; cuộc tổng tuyển cử không bao giờ diễn ra.'],
    ['Dò tin những người đã vào Nam', 'Hỏi đường xuống Hải Phòng, nơi tàu đón người vào Nam; chờ thư của người quen, chưa quyết.', { b: -2, qg: 8, vm: -8 }, 'Những lá thư đầu tiên từ Sài Gòn đến tay. Ở hay đi, cả nhà còn phải bàn.'],
  ]],
  ['dc54', 'all', [
    ['Đón người di cư', 'Cho một gia đình Bắc di cư ở nhờ.', { g: -5, u: 4, lg: 5, qg: 5 }, 'Nhà ấy sau thành thông gia.', undefined, 'donDiCu54'],
    ['Giữ nhà, không nhận', 'Sợ khác đạo, khác giọng.', { lg: -3 }, 'Hàng xóm mới đến, nhìn nhau xa lạ nhiều năm.'],
  ]],
  ['vc55', 'NE,NW,T2', [
    ['Tham gia chính quyền mới', 'Làm xã trưởng thời Đệ nhất Cộng hoà.', { b: 8, u: 2, qg: 20, vm: -20 }, 'Ba năm sau, đêm nào cũng lo ám sát.'],
    ['Bỏ phiếu rồi về', 'Không dính vào chính trị.', { qg: 3 }, 'Phiếu bầu dòng họ nằm trong con số 98%.'],
  ]],
  ['cc53', 'B,T1', [
    ['Bị quy địa chủ', 'Dòng họ có ruộng nhiều hơn làng.', { g: -25, b: -15, u: -15, d: -2, vm: -15, lg: -10 }, 'Mất ruộng, mất người. Năm sau được sửa sai, nhưng ruộng không về.'],
    ['Hiến ruộng trước', 'Tự nguyện giao ruộng cho nông hội.', { g: -15, u: 4, vm: 10, lg: 5 }, 'Giữ được người và tiếng tốt. Ruộng thì mất như mọi nhà.'],
    ['Là bần nông được chia ruộng', 'Dòng họ nghèo, nay có ruộng.', { g: 12, u: 2, vm: 15, lg: 3 }, 'Lần đầu dòng họ có tên trong sổ điền.'],
  ]],
  ['bx55', 'NE', [
    ['Tránh khỏi Chợ Lớn', 'Dọn về quê khi hai bên bắn nhau.', { b: -6, g: -3 }, 'Nhà phố cháy mất một gian.'],
    ['Ủng hộ quân chính phủ', 'Cho lính Diệm dùng nhà làm chốt.', { b: -3, qg: 12, lg: -3 }, 'Bình Xuyên rút, dòng họ được tỉnh trưởng cảm ơn.'],
  ]],
  ['nv56', 'B', [
    ['Mua và giữ các số báo Nhân Văn', 'Trong họ có người thích văn chương.', { u: 2, vm: -8 }, 'Báo giấu trong tủ ba mươi năm.'],
    ['Phê phán theo chủ trương', 'Phát biểu trong buổi họp.', { vm: 6, u: -2 }, 'Được tin cậy hơn ở cơ quan.'],
  ]],
  ['ts59', 'T1,QT', [
    ['Đi bộ đội Trường Sơn', 'Người con theo Đoàn 559.', { d: -2, u: 6, vm: 15 }, 'Mười năm trong rừng. Về với sốt rét và một tấm huân chương.'],
    ['Góp gạo cho đoàn vận tải', 'Gạo của họ đi vào Nam.', { g: -8, vm: 8 }, 'Thóc ra đi lặng lẽ mỗi mùa.'],
  ]],
  ['mt60', 'NE,NW', [
    ['Theo Mặt trận Giải phóng', 'Người của họ vào bưng.', { d: -3, u: 6, vm: 15, qg: -20 }, 'Ban ngày là dân, ban đêm là người của Mặt trận.'],
    ['Theo chính quyền Sài Gòn', 'Vào dân vệ ấp chiến lược.', { b: 5, qg: 15, vm: -15 }, 'Ngủ trong ấp sau hàng rào kẽm gai.'],
    ['Đứng giữa', 'Ngày nộp thuế, đêm nộp gạo.', { g: -8, b: -5, lg: 3 }, 'Cả hai bên đến nhà, cả hai bên đều lấy.'],
  ]],
  ['dk60', 'NW', [
    ['Theo Đồng khởi', 'Cả họ theo dân làng nổi dậy, phá bộ máy xã.', { d: -2, u: 7, vm: 18, qg: -20 }, 'Xã về tay những người nổi dậy. Rồi bom.'],
    ['Lánh lên tỉnh', 'Tránh xa chuyện làng.', { b: -5, g: -5 }, 'Về sau ruộng đã có người khác cày.'],
  ]],
  ['dc63', 'NE', [
    ['Đi theo đoàn biểu tình Phật giáo', 'Nhà theo Phật.', { u: 4, qg: -8, lg: 5 }, 'Bị bắt một đêm, được thả sáng hôm sau.'],
    ['Giữ im lặng', 'Nhà theo Công giáo hoặc không muốn lộ.', { qg: 3 }, 'Sau đảo chính, mọi thứ lại đổi.'],
  ]],
  ['ab63', 'NE', [
    ['Tản cư khỏi Ấp Bắc', 'Trực thăng, pháo, súng máy.', { g: -8, b: -3, d: -1 }, 'Về nhà thấy mái bị đạn xuyên.'],
    ['Che giấu du kích', 'Hầm bí mật sau nhà.', { g: -5, u: 6, vm: 15, qg: -15, my: -10 }, 'Hầm không bị lộ suốt chiến tranh.'],
  ]],
  ['qd63', '', [
    ['Về chùa thắp hương', 'Cùng Phật tử tưởng niệm.', { u: 2, qg: -4, lg: 3 }, 'Bức ảnh ngọn lửa treo trong nhà.'],
    ['Không bày tỏ', 'Chuyện tôn giáo nhạy cảm.', {}, 'Tin đến nhà qua radio.'],
  ]],
  ['vb64', '', [
    ['Chuẩn bị hầm trú ẩn', 'Biết bom sắp tới miền Bắc.', { b: -4, d: 2 }, 'Hầm cứu được hai mạng người năm 1972.'],
    ['Không', 'Tin xa quá.', {}, 'Bom đến sớm hơn mọi người nghĩ.'],
  ]],
  ['dn65', 'T2', [
    ['Làm việc cho căn cứ Mỹ', 'Giặt đồ, bán hàng cho lính.', { b: 15, u: -5, my: 12, qg: 5, vm: -12 }, 'Đô la và nhạc rock vào nhà. Làng gọi là "nhà Mỹ".'],
    ['Dọn khỏi vùng căn cứ', 'Đất bị trưng dụng làm sân bay.', { g: -10, b: 5, my: -5 }, 'Được đền bù ít, mất ruộng nhiều.'],
  ]],
  ['id65', 'T2', [
    ['Tản cư khỏi Tây Nguyên', 'Người Kinh ở Pleiku đi xuống đồng bằng.', { g: -6, b: -5 }, 'Rẫy cà phê bỏ hoang.'],
    ['Ở lại', 'Rừng vẫn là nhà.', { d: -1, u: 2 }, 'Pháo đi qua rẫy mỗi tuần.'],
  ]],
  ['mt68', 'all', [
    ['Trú trong hầm nhà thờ', 'Huế, Sài Gòn: đạn khắp nơi.', { g: -8, b: -5, d: -1 }, 'Hai mươi lăm ngày trong hầm. Ra ngoài, thành phố khác hẳn.'],
    ['Dẫn đường cho quân Giải phóng', 'Người của họ biết đường thành nội.', { u: 6, vm: 15, qg: -20, my: -15, d: -2 }, 'Sau trận, đổi tên, đổi chỗ ở.'],
    ['Giúp binh sĩ VNCH bị thương', 'Mở cửa nhà làm trạm băng bó.', { g: -5, u: 4, qg: 12, vm: -8 }, 'Có người lính sau này quay lại tạ ơn, năm 1990.', undefined, 'cuuLinh68'],
  ]],
  ['ks68', 'QT', [
    ['Rời Khe Sanh', 'Dân quanh căn cứ được đưa đi.', { g: -10, b: -3 }, 'Không bao giờ quay lại bản cũ.'],
    ['Ở lại vùng Bru', 'Sống với người Bru-Vân Kiều.', { d: -1, lg: 5 }, 'Học tiếng Bru, mất một người vì bom.'],
  ]],
  ['ml68', 'T2', [
    ['Làm chứng về Sơn Mỹ', 'Kể cho nhà báo nước ngoài.', { u: 7, my: -10, qg: -5 }, 'Lời kể được in ở Mỹ. Ở quê, không ai nhắc nữa.'],
    ['Im lặng', 'Sợ trả thù.', { u: -3 }, 'Hai mươi năm sau mới dám kể cho con.'],
  ]],
  ['hcm69', 'all', [
    ['Để tang', 'Treo cờ rủ, lập bàn thờ.', { vm: 8, qg: -5 }, 'Bàn thờ nhỏ trong góc nhà, giữ đến nay.'],
    ['Không bày tỏ', 'Việc nước là việc nước; nhà lo việc nhà.', {}, 'Nghe tin trên BBC.'],
  ]],
  ['lk71', 'QT', [
    ['Đi lính Sư đoàn 1 VNCH', 'Người con bị động viên.', { d: -2, qg: 5, vm: -10 }, 'Trở về từ Nam Lào với một chân.'],
    ['Trốn lính', 'Lên rừng, đổi tên.', { b: -8, qg: -12, vm: 5 }, 'Sống chui ba năm, rồi theo luôn bên kia.'],
  ]],
  ['qt72', 'QT,T2', [
    ['Chạy trên "Đại lộ Kinh hoàng"', 'Rời Quảng Trị theo Quốc lộ 1.', { g: -12, b: -8, d: -3 }, 'Mất hai người trên đường. Tới Huế với hai bàn tay trắng.'],
    ['Ở lại quê nhà', 'Không chạy vào Nam; quê nay thuộc vùng Quân đội Nhân dân Việt Nam kiểm soát.', { g: -8, d: -1, vm: 4, qg: -10 }, 'Sống dưới bom B-52 ba tháng.'],
  ]],
  ['lb72', 'B', [
    ['Sơ tán khỏi Hà Nội', 'Về quê tránh bom.', { g: -6, b: -4 }, 'Phố Khâm Thiên bị san phẳng. Nhà bạn ở cách đó hai phố.'],
    ['Ở lại trực chiến', 'Người của họ trong tự vệ.', { d: -1, vm: 4 }, 'Mười hai ngày đêm trên trận địa tự vệ giữa tiếng bom. Hết đợt ném bom, người ấy về nhà, ít nói hẳn đi.'],
  ]],
  ['pr73', 'all', [
    ['Tin hoà bình, sửa nhà', 'Lấy bạc dành dụm ra xây.', { b: -10, g: 3, u: 1 }, 'Nhà xây xong năm 1974. Năm 1975 đổi chủ.'],
    ['Không tin, giữ của', 'Để bạc trong lu.', { b: 3 }, 'Lu bạc năm 1975 đổi tiền thành gần không.'],
  ]],
  ['hs74', '', [
    ['Quyên góp cho hải quân VNCH', 'Góp tiền tưởng niệm 74 tử sĩ.', { b: -4, u: 3, qg: 8 }, 'Tấm bằng cảm ơn giữ trong album.'],
    ['Theo dõi tin tức', 'Không làm gì.', {}, 'Hoàng Sa thành cái tên trong sách.'],
  ]],
  ['bmt75', 'T2', [
    ['Chạy theo Quốc lộ 7', 'Rút khỏi Tây Nguyên cùng đoàn quân, đoàn dân.', { g: -15, b: -10, d: -4 }, 'Con đường chết. Tới Tuy Hoà còn một nửa.'],
    ['Ở lại Buôn Ma Thuột', 'Không chạy.', { g: -5, vm: 5, qg: -5 }, 'Thị xã đổi chủ trong hai ngày. Rẫy còn nguyên.'],
  ]],
  ['xl75', 'NE', [
    ['Tản cư về Sài Gòn', 'Tránh pháo Xuân Lộc.', { g: -8, b: -5 }, 'Tới Sài Gòn mười ngày trước 30 tháng Tư.'],
    ['Tiếp tế cho Sư đoàn 18', 'Nước, cơm, băng gạc.', { g: -6, u: 4, qg: 10, vm: -8 }, 'Sau này bị hỏi về chuyện này trong trại cải tạo.'],
  ]],
  ['sg75', 'all', [
    ['Di tản', 'Lên tàu, lên trực thăng, ra biển.', { g: -18, b: -15, d: -3, u: -5, qg: 5, my: 15, nn: -20 }, 'Guam, rồi California. Dòng họ bắt đầu lại từ số không, bằng tiếng Anh.', 'ditan'],
    ['Ở lại, trình diện', 'Người làm việc cho chế độ cũ đi học tập cải tạo.', { b: -15, d: -1, u: -8, nn: -5, qg: 0 }, 'Ba năm, năm năm, có người mười năm. Nhà thuộc diện "nguỵ quân nguỵ quyền".', 'caitao'],
    ['Đón quân giải phóng', 'Treo cờ, mở cửa.', { u: 4, vm: 12, nn: 15, qg: -15 }, 'Dòng họ có người vào uỷ ban quân quản phường.'],
  ]],
  ['cm75', '', [
    ['Đưa thân nhân từ Campuchia về', 'Hoa kiều, Việt kiều chạy Khmer Đỏ.', { g: -6, d: 3, u: 3, lg: 3 }, 'Thêm năm miệng ăn, thêm năm người sống.'],
    ['Không liên quan', 'Chuyện bên kia biên giới.', {}, 'Tin đến muộn và kinh hoàng.'],
  ]],
  ['tn76', 'all', [
    ['Vào hợp tác xã', 'Góp ruộng, trâu, nông cụ.', { g: -8, b: -3, nn: 12, lg: 4 }, 'Công điểm thay cho thóc. Thóc ít đi.'],
    ['Đi kinh tế mới', 'Nhận đất ở vùng mới.', { g: -10, b: -5, d: -1, nn: 8 }, 'Đất chua, sốt rét. Một nửa quay về thành phố.'],
    ['Xin ở lại thành phố', 'Lo lót để không phải đi.', { b: -10, nn: -5 }, 'Ở lại, nhưng sổ gạo cắt một nửa.'],
  ]],
  ['ct78', 'NE', [
    ['Bị kiểm kê, mất cửa hàng', 'Dòng họ buôn bán ở Chợ Lớn.', { b: -25, g: -5, u: -5, nn: -15 }, 'Cửa hàng của nhà thành cửa hàng mậu dịch.'],
    ['Giao nộp sớm, xin việc nhà nước', 'Chủ động hợp tác.', { b: -6, nn: 8 }, 'Làm công nhân viên trong chính tiệm của mình.'],
    ['Giấu vàng, chuẩn bị đi', 'Chôn vàng, tìm đường.', { b: -5, nn: -10 }, 'Vàng này mua được chỗ trên ghe năm 1980.'],
  ]],
  ['cp79', 'NW', [
    // con còn ở mặt trận thì cả nhà không đi được trước năm 1989 (play.ts barred): nói trước lúc chọn
    ['Đi bộ đội tình nguyện', 'Người con sang Campuchia; khi con còn ở mặt trận, cả nhà chưa thể ra đi.', { d: -2, u: 6, nn: 15 }, 'Mười năm sau về, không nói gì về Campuchia.'],
    ['Tản cư khỏi biên giới', 'Khmer Đỏ tàn sát Ba Chúc.', { g: -10, b: -5, d: -1 }, 'Về lại khi quân Việt Nam đã sang Phnom Penh.'],
  ]],
  ['bb79', 'B', [
    ['Đi dân quân biên giới', 'Người của họ lên Lạng Sơn.', { d: -2, nn: 5 }, 'Một tháng chiến tranh, cả đời mang vết sẹo.'],
    ['Đón bà con biên giới sơ tán về', 'Nhường gian nhà ngoài cho người Lạng Sơn chạy xuống.', { g: -8, b: -4 }, 'Thị xã Lạng Sơn bị san phẳng. Bà con ở lại nhà mình đến hết mùa gặt mới về dựng lại.'],
  ]],
  ['tn80', 'all', [
    // cả nhà đi (endings.ts GONE: từ năm sau, các thẻ nói từ xứ người); gửi một người đi thì cả nhà còn ở lại (guiDi)
    ['Cả nhà vượt biên', 'Bán hết nhà cửa, mua chỗ cho cả nhà trên một chiếc ghe.', { b: -25, g: -15, d: -4, u: -5, nn: -25, my: 8 }, 'Ghe lênh đênh hai tuần mới tới trại tị nạn; có người trong nhà không tới bờ. Sau nhiều tháng ở trại, cả nhà được nhận đi định cư; lá thư đầu tiên gửi về cho họ hàng ở quê kèm tấm ảnh chụp trước căn nhà thuê.', 'vuotbien'],
    ['Ở lại', 'Chịu đói qua thời bao cấp.', { g: -8, nn: 5 }, 'Sổ gạo, tem phiếu, xếp hàng. Nhưng còn nhau.'],
    ['Gửi một người đi, giữ phần còn lại', 'Dồn tiền cho một người con.', { b: -15, d: -1, nn: -8, my: 8 }, 'Người ấy tới Pulau Bidong, rồi Úc. Thùng đồ đầu tiên về năm 1983.', 'guiDi'],
  ]],
  ['vx84', 'B', [
    ['Đi lính Vị Xuyên', 'Người con nhập ngũ lên Hà Giang.', { d: -2, u: 6, nn: 10 }, 'Những ngày tháng 7 năm 1984 không có trong sách giáo khoa, chỉ có trong trí nhớ dòng họ.'],
    ['Không', 'Nhà đã có người đi.', {}, 'Tin từ biên giới đến bằng thư tay.'],
  ]],
  ['dm86', 'all', [
    ['Mở hiệu buôn, khoán sản', 'Làm ăn tư nhân ngay khi được phép.', { b: 20, g: 8, u: 4, nn: 8 }, 'Năm 1990 có xe máy đầu tiên trong làng.', 'dmBiz'],
    ['Ở lại biên chế nhà nước', 'Lương ổn định.', { b: 3, nn: 6 }, 'Lương đủ sống, không giàu.'],
    ['Hoài nghi', 'Sợ "cởi trói rồi lại trói".', { b: -2, u: -2 }, 'Chậm chân mười năm.'],
  ]],
  ['gm88', '', [
    ['Góp tiền cho Trường Sa', 'Đóng góp qua báo.', { b: -3, u: 3, nn: 6 }, 'Tên dòng họ trên danh sách báo Tuổi Trẻ.'],
    ['Theo dõi', 'Tin tức ít ỏi.', {}, 'Gạc Ma thành một cái tên mãi sau này mới được nhắc.'],
  ]],
  ['kh89', '', [
    ['Đón con về từ Campuchia', 'Bộ đội tình nguyện về nước.', { d: 2, u: 2, lg: 3 }, 'Về với vết thương và nghề sửa xe học trong quân ngũ.'],
    ['Không có ai đi', 'Dòng họ không có lính.', {}, 'Lễ đón ở bến xe tỉnh.'],
  ]],
  ['bt91', 'B', [
    ['Buôn hàng Trung Quốc qua biên giới', 'Cửa khẩu mở lại.', { b: 15, g: 2, nn: 3 }, 'Hàng Tàu tràn vào, dòng họ giàu lên từ đó.'],
    ['Mất việc ở Liên Xô', 'Người đi lao động xuất khẩu về nước.', { b: -5, d: 2 }, 'Về với vali hàng và tiếng Nga.'],
  ]],
  // Bộ gốc: nhà không có ai ở nước ngoài. Nhà có người đã đi, hay cả nhà đã ra đi: VARIANT hn95.
  ['hn95', 'all', [
    ['Làm cho công ty nước ngoài', 'Văn phòng các hãng Mỹ, châu Âu mở ở Hà Nội, Sài Gòn.', { b: 10, u: 1, my: 6, nn: 2 }, 'Lương trả bằng đô la, gấp mấy lần lương nhà nước. Tối tối cả nhà học thêm tiếng Anh.'],
    ['Mở công ty xuất khẩu', 'Thị trường mở.', { b: 12, g: -2, nn: 5, my: 5 }, 'Container đầu tiên đi Mỹ năm 2001.'],
  ]],
  ['bg99', '', [
    ['Nhận ruộng tái định cư', 'Ruộng sát biên giới được phân định lại.', { g: 4, nn: 4 }, 'Cột mốc mới cách ruộng ba trăm mét.'],
    ['Không ảnh hưởng', 'Quê xa biên giới.', {}, 'Tin trên thời sự.'],
  ]],
  ['vbb00', '', [
    ['Đóng tàu đánh cá xa bờ', 'Ngư trường được phân định.', { b: -8, g: 10, nn: 4 }, 'Tàu về đầy cá, nhưng ngày càng ít.'],
    ['Không', 'Nhà không đi biển.', {}, 'Cá vẫn mua ở chợ.'],
  ]],
  ['wto07', 'all', [
    ['Mở xưởng gia công xuất khẩu', 'Hàng may mặc đi Mỹ, EU.', { b: 18, g: 2, d: 2, nn: 5 }, 'Xưởng 50 công nhân, rồi 500.'],
    ['Giữ ruộng, nuôi tôm', 'Nông nghiệp vẫn là gốc.', { g: 10, b: 5 }, 'Tôm được mùa, rồi mất mùa, rồi được.'],
    ['Cho con du học', 'Đầu tư vào người.', { b: -15, u: 6, d: -1 }, 'Về với bằng thạc sĩ và một công ty khởi nghiệp.'],
  ]],
  ['hd14', '', [
    ['Xuống đường phản đối', 'Biểu tình ôn hoà ở Hà Nội, Sài Gòn.', { u: 3, nn: -4 }, 'Ảnh đăng trên mạng.'],
    ['Góp tiền cho ngư dân', 'Ủng hộ tàu cá Lý Sơn.', { b: -3, u: 2, nn: 3 }, 'Thư cảm ơn từ Quảng Ngãi.'],
  ]],
  ['pca16', '', [
    ['Theo dõi và chia sẻ', 'Phán quyết được bàn trên mạng.', { u: 1 }, 'Một cuộc tranh luận trong nhóm gia đình.'],
    ['Không quan tâm', 'Chuyện xa.', {}, 'Tin lướt qua màn hình.'],
  ]],
  ['st25', 'all', [
    ['Đón tên tỉnh mới', 'Quê nhập vào tỉnh khác.', { nn: 3, lg: 2 }, 'Địa chỉ trên căn cước đổi, mộ tổ vẫn ở chỗ cũ.'],
    ['Lưu giữ tên cũ trong gia phả', 'Ghi cả hai tên.', { u: 2, lg: 3 }, 'Gia phả dòng họ có thêm một trang.'],
  ]],
  // ---- Đời thường (12.2026): báo chí, trường học, phụ nữ, kinh tế, dịch bệnh. Thẻ sau 1975 ghi đủ năm vùng thay vì
  // 'all': nhà đã ra nước ngoài không bị hỏi việc trong nước (play.ts mustDecide). ----
  ['gd65', 'NE', [
    ['Cho con học chữ Quốc ngữ', 'Trường tổng dạy chữ mới; học xong có thể làm thông ngôn, thư ký.', { b: 4, u: -2, ph: 6, tr: -3 }, 'Đứa con đọc được tờ công báo cho cả xóm nghe. Các cụ đồ trong làng thôi không sang chơi nữa.'],
    ['Giữ chữ thánh hiền', 'Chữ ấy là chữ của người Tây; con cháu học chữ Nho với thầy đồ.', { u: 3, ph: -4, lg: 3 }, 'Lớp thầy đồ còn dăm đứa trẻ. Giấy tờ quan mới gửi về, nhà phải nhờ người khác đọc.'],
    ['Học cả hai thứ chữ', 'Sáng chữ Nho, chiều chữ Quốc ngữ.', { b: -3, g: -2, u: 1, lg: 2 }, 'Tốn gạo nuôi hai thầy. Đứa trẻ viết văn tế bằng chữ Nho, viết đơn bằng chữ Quốc ngữ.'],
  ]],
  ['th19', '', [
    ['Cho con vào trường Pháp – Việt', 'Học chữ Quốc ngữ, chữ Pháp; thi lấy bằng Thành chung.', { b: -5, u: 2, ph: 5 }, 'Mười năm sau, người con làm giáo học ở tỉnh lỵ, mỗi tháng gửi lương về.'],
    ['Giữ nếp nhà nho', 'Vẫn mời thầy đồ dạy chữ Hán tại nhà.', { b: -2, u: 2, lg: 3 }, 'Lứa học trò cuối cùng của thầy đồ. Câu đối Tết trong làng vẫn do nhà mình viết.'],
    ['Cho con gái đi học', 'Trường nữ học mới mở ở tỉnh.', { b: -4, u: 1, lg: -2 }, 'Làng xì xào. Mười năm sau, cô là người đọc thư từ, khế ước cho cả họ.'],
  ]],
  ['pct26', '', [
    ['Để tang cụ Phan', 'Lập bàn thờ, đeo băng tang.', { u: 3, ph: -5, lg: 3 }, 'Lý trưởng ghi tên nhà mình vào sổ. Trong làng, người ta chào hỏi nhà mình trọng hơn.'],
    ['Cho con bãi khoá', 'Học sinh các trường nghỉ học để tang.', { b: -3, u: 2, ph: -8 }, 'Người con bị đuổi học, về quê dạy lớp vỡ lòng. Tên nằm trong sổ mật thám từ đó.'],
    ['Không dính vào', 'Việc của người ta; nhà còn ruộng phải cày.', { u: -2, ph: 2 }, 'Đám tang đi qua. Mấy đứa trẻ trong họ hỏi cụ Phan là ai, không ai trả lời.'],
  ]],
  ['kh31', 'all', [
    ['Bán bớt ruộng trả nợ', 'Lúa bán không đủ tiền thuế; bán mấy sào ở xa.', { g: -8, b: 4 }, 'Hết nợ, còn ít ruộng. Mấy sào ấy mười năm sau vẫn không chuộc lại được.'],
    ['Vay lãi giữ ruộng', 'Cầm khế ruộng cho chủ nợ, chờ giá lúa lên.', { b: -10, u: -2 }, 'Lãi mẹ đẻ lãi con. Lúc giá lúa lên lại thì nhà vừa trả xong nợ.'],
    ['Cho người đi làm phu', 'Một người vào đồn điền cao su lấy tiền công.', { d: -1, b: 5, ph: 2 }, 'Ba năm sau người ấy trở lại làng, gầy rộc vì sốt rét, ít nói hẳn đi.'],
  ]],
  ['pn32', '', [
    ['Cho con gái lên tỉnh học', 'Học hết bậc tiểu học, rồi học nghề cô giáo, cô đỡ.', { b: -5, u: 2 }, 'Cô về làng mở lớp. Lần đầu trong họ có người đàn bà ký tên mình vào giấy tờ.'],
    ['Để con tự chọn chồng', 'Thôi lệ cha mẹ đặt đâu con ngồi đấy.', { d: 1, u: -2, lg: -3 }, 'Đám cưới không môn đăng hộ đối, làng dị nghị một dạo. Rồi cháu nội ra đời, không ai nhắc nữa.'],
    ['Giữ nếp nhà', 'Sách báo mới để ngoài cổng.', { u: 1, lg: 3 }, 'Con gái trong nhà vẫn lấy chồng theo lời cha mẹ. Tờ báo cũ thì có đứa giấu dưới gối.'],
  ]],
  ['bd46', 'all', [
    ['Mở lớp bình dân tại nhà', 'Cho mượn gian giữa; người biết chữ dạy người chưa biết.', { b: -2, u: 4, vm: 6, lg: 4 }, 'Tối nào nhà cũng sáng đèn dầu. Bà cụ sáu mươi tuổi viết được tên mình trước ngày bầu cử.'],
    ['Đi học, đi bầu', 'Cả nhà học chữ rồi đi bỏ phiếu.', { vm: 4, lg: 2 }, 'Lá phiếu đầu tiên trong đời. Người đàn bà trong nhà lần đầu được hỏi ý về việc nước.'],
    ['Đứng ngoài', 'Thời buổi chưa biết ai lên ai xuống.', { u: -1, vm: -4 }, 'Qua cổng làng phải đọc được chữ trên bảng mới cho đi; người nhà mình vòng lối ruộng.'],
  ]],
  ['bdd65', 'all', [
    ['Nhận phần ruộng của người đi xa', 'Vợ, mẹ, con dâu cày bừa thay đàn ông.', { g: 4, u: 3, nn: 5 }, 'Đàn bà trong nhà học cày, học bừa. Hợp tác xã bầu người con dâu làm đội trưởng.'],
    ['Vào đội dân quân trực chiến', 'Ngày làm đồng, đêm trực ụ súng.', { g: -3, u: 3, nn: 8 }, 'Khẩu súng trường dựng ở bờ ruộng. Việc đồng chậm lại, nhưng làng có tên trên báo tỉnh.'],
    ['Sơ tán con nhỏ, giữ nhà', 'Gửi trẻ về quê xa thành phố.', { g: -3, b: -3, d: 1 }, 'Lũ trẻ lớn lên ở nhà người. Hết ném bom mới đón về, đứa út không nhận ra mẹ.'],
  ]],
  ['k100', 'B,T1,T2,NE,NW', [
    ['Nhận khoán, làm thêm giờ', 'Ruộng khoán theo đầu người; vượt mức thì được giữ.', { g: 8, nn: 3 }, 'Cả nhà ra đồng từ mờ sáng. Lần đầu sau nhiều năm, bồ thóc còn tới giáp hạt.'],
    ['Làm đủ công điểm như cũ', 'Chưa tin chính sách bền.', { g: 1, nn: 2 }, 'Nhà bên vượt khoán, nhà mình đủ ăn. Sang vụ sau mới dám nhận thêm.'],
    ['Bỏ ruộng ra chợ', 'Buôn chuyến, chạy chợ trời.', { g: -4, b: 8, u: -2, nn: -6 }, 'Mấy lần bị thu hàng ở trạm kiểm soát. Tiền có, nhưng mang tiếng con buôn.'],
  ]],
  ['gl85', 'B,T1,T2,NE,NW', [
    ['Đổi hết ra tiền mới', 'Xếp hàng ở bàn đổi tiền; mỗi hộ đổi ngay được một mức nhất định.', { b: -8, nn: 3 }, 'Phần vượt mức phải gửi lại chờ xét. Lúc nhận được thì số tiền ấy mua chưa nổi một tạ gạo.'],
    ['Mua vàng, mua gạo trước', 'Nghe tin đồn, đem tiền đổi ra thứ giữ được giá.', { g: 4, b: -2, nn: -4 }, 'Gạo, xà phòng, mấy chỉ vàng. Sang năm, cả xóm sang vay gạo nhà mình.'],
    ['Mang hàng ra chợ đổi hàng', 'Tiền mất giá từng tuần; lấy gà đổi vải, lấy gạo đổi thuốc.', { g: -2, lg: 4 }, 'Chợ làng quay về thời đổi chác. Không ai giàu lên, cũng không ai mất trắng.'],
  ]],
  ['in97', '', [
    ['Mở quán Internet', 'Mấy máy tính cũ, một đường dây điện thoại.', { g: -2, b: 8, u: 1 }, 'Học sinh cả phố tới “chat”. Ba năm sau quán có hai mươi máy.'],
    ['Cho con học tin học', 'Mua trả góp một bộ máy tính.', { b: -6, u: 3 }, 'Người con thi đỗ ngành công nghệ, về sau làm cho một công ty phần mềm.'],
    ['Chưa cần', 'Thư tay vẫn tới, điện thoại bàn vẫn gọi được.', {}, 'Mười năm sau, cháu nội dạy ông bà gọi video cho người thân ở xa.'],
  ]],
  ['dn00', '', [
    ['Lập công ty gia đình', 'Đăng ký trong mấy ngày, không phải xin giấy phép như trước.', { g: -3, b: 12, nn: 3 }, 'Xưởng mộc sau nhà thành công ty có con dấu. Mười năm sau thuê ba chục thợ.'],
    ['Mua cổ phiếu', 'Đem tiền tiết kiệm ra sàn.', { b: 5, u: -1 }, 'Lên rồi xuống. Giữ được tới sau thì có lãi; bán lúc hoảng thì mất một nửa.'],
    ['Gửi tiết kiệm, giữ đất', 'Làm ăn lớn là việc của người khác.', { g: 2, b: 2 }, 'Sổ tiết kiệm lãi đều. Mảnh đất ven đường mười năm sau thành mặt phố.'],
  ]],
  ['ld14', '', [
    ['Vào khu công nghiệp', 'Hai vợ chồng thuê trọ, gửi con cho ông bà.', { d: -1, b: 8, lg: -3 }, 'Mỗi tháng gửi tiền về. Tết mới gặp con; đứa nhỏ gọi bà nội là mẹ.'],
    ['Vay tiền đi làm việc ở nước ngoài', 'Nhật Bản, Hàn Quốc, Đài Loan; phí môi giới bằng mấy năm làm ruộng.', { d: -1, b: 10 }, 'Ba năm trả xong nợ, hai năm sau có tiền xây nhà. Người đi về, trong giấc ngủ còn nói lẫn tiếng nước người.'],
    ['Ở lại làm ruộng, giữ nhà', 'Ruộng ít nhưng nhà đủ người.', { g: 3, b: -2, lg: 3 }, 'Làng vắng thanh niên. Ruộng nhà hàng xóm bỏ hoang, mình mượn cấy thêm.'],
  ]],
  ['cv21', 'B,T1,T2,NE,NW', [
    ['Ở yên trong nhà', 'Sống bằng gạo dự trữ và túi rau của tổ dân phố.', { g: -3, b: -6, nn: 3 }, 'Bốn tháng không ra khỏi ngõ. Hết giãn cách, tiệm của nhà phải làm lại từ đầu.'],
    ['Nấu cơm cho khu cách ly', 'Góp gạo, góp công cho bếp ăn thiện nguyện.', { g: -5, b: -3, u: 5, lg: 5 }, 'Mỗi ngày mấy trăm suất cơm. Xóm giềng nhớ mãi nồi cơm mùa dịch của nhà mình.'],
    ['Về quê', 'Hết việc, hết tiền trọ; chở cả nhà bằng xe máy về quê.', { b: -8, nn: -2, lg: 2 }, 'Hơn nghìn cây số trên xe máy, qua những chốt kiểm dịch. Về tới nơi, cả nhà cách ly thêm hai tuần ngoài bãi.'],
  ]],
];

export const CARD = Object.fromEntries(CARDS.map(c => [c[0], c])) as Record<string, Card>;

/** Thẻ cả nước viết cho một vùng: lựa chọn thay thế theo vùng quê (B, T1, T2, NE, NW), cùng số lựa chọn với thẻ gốc
    (S.cards lưu chỉ số lựa chọn). npm run scenes kiểm số lựa chọn. */
/** `notPicks`: không dùng bộ này nếu dòng họ đã chọn một trong các hướng đó (vd. nhà miền Bắc đã di cư vào Nam năm 1954).
    `regions` bỏ trống: mọi vùng. `after`: chỉ dùng khi dòng họ đã chọn một trong các lựa chọn đó trước ('khoá=chỉ số'
    như trong S.cards; biến cố riêng là 'x:id'), vd. đã có người vượt biên năm 1978 thì năm 1980 có đường bảo lãnh. */
/** `homes`: chỉ cho các quê này (khoá trong HOMES), khi khác biệt nằm ở từng tỉnh chứ không ở cả vùng (sáp nhập tỉnh 2025). */
/** `regions` là vùng dòng họ đang sống vào năm của sự kiện (play.ts regionAt: sau Genève có nhà di cư, có nhà tập kết);
    `from`: vùng quê gốc. `picks`: dòng họ đã chọn một trong các hướng đó (thẻ hỏi "làm thế nào" thay vì hỏi lại điều điểm
    rẽ vừa chọn). `flags`: đã có một lựa chọn mang cờ đó trước năm của sự kiện (vd. có người đã ra nước ngoài).
    `scope`: phạm vi thay cho thẻ gốc (vd. '' = tuỳ chọn cho quê này). Bộ đầu tiên khớp được dùng. */
/** Năm 1995 với một nhà đã ở xứ người (Ra đi ở điểm rẽ 6, hay cả nhà đã ra đi trên thẻ: di tản 1975, "bán chính thức"
    1979, vượt biển, đi diện đoàn tụ 1980): về thăm quê, về làm ăn. Không nói nhà ở nước nào. */
const VISIT95: Choice[] = [
  ['Về thăm quê lần đầu', 'Việt Nam vừa bình thường hoá quan hệ với Mỹ và vào ASEAN; mua vé máy bay về thăm quê.', { b: -8, u: 4, my: 5, lg: 6, nn: 3 }, 'Hải quan lục từng thùng quà. Mộ tổ xây lại; cả họ chụp tấm ảnh chung đầu tiên sau ngần ấy năm xa cách.', 'kieuhoi'],
  ['Về nước làm ăn', 'Lệnh cấm vận vừa bỏ; mở văn phòng đại diện ở quê nhà.', { b: 12, g: -2, nn: 5, my: 5 }, 'Giấy phép mất hai năm, đối tác đổi ba lần. Container đầu tiên đi Mỹ năm 2001.'],
];
/** `special`: chỉ dùng khi biến cố riêng ấy gắn vào chính sự kiện này (play.ts specialFor: điều kiện xét lúc thẻ còn bỏ
    ngỏ, rồi chốt lúc quyết định trong S.xs, nên chỉ số đã lưu không đổi nghĩa khi gia sản đổi về sau). */
export interface Variant { regions?: string[]; from?: string[]; homes?: string[]; picks?: string[]; notPicks?: string[]; after?: string[]; flags?: Flag[]; special?: string; scope?: string; choices: Choice[] }
export const VARIANT: Record<string, Variant[]> = {
  /* ---- Cả nhà đã ra nước ngoài (cờ endings.ts GONE: di tản tháng 4.1975, "bán chính thức" 1979, vượt biển hay đi diện
     đoàn tụ ODP 1980; hasFlag chỉ tính thẻ năm trước năm của sự kiện): thẻ cả nước sau đó nói từ xứ người. Thẻ theo vùng
     và biến cố trong nước không còn bắt buộc (play.ts abroad). Đặt trước các bộ khác của cùng thẻ: bộ đầu tiên khớp được
     dùng. Lời không nói nhà ở nước nào (Mỹ, Canada, Úc, Pháp…), trừ năm 1976 (chỉ nhà di tản đã ở xứ người) và năm 1980. Ra
     đi đã tốn gần hết của: mỗi thẻ có một lựa chọn rẻ nhất (hay có lời) hợp cả đường Nhà nước lẫn đường Mỹ, để nhà trung
     thành không bị khoá (npm run scenes). Bản lưu đã quyết các thẻ này trước khi chúng nói từ xứ người: chỉ số giữ, nên
     các bộ xếp cùng thứ tự nghĩa với bộ cũ (làm ăn / ở yên / chờ xem…). ---- */
  // 1976: năm đầu ở xứ người. Trại tị nạn ở Mỹ đóng cửa cuối năm 1975; muốn ra trại phải có người bảo trợ (hội thánh,
  // hội đoàn, người thân); nhiều nhà sau đó dời về California, nơi người Việt tụ lại.
  tn76: [
    { flags: GONE, choices: [
      ['Ở lại với hội thánh bảo trợ', 'Một hội thánh ở thị trấn nhỏ miền Trung Tây nước Mỹ đã bảo lãnh cả nhà ra khỏi trại tị nạn.', { g: -6, b: -3, u: 1, my: 10 }, 'Hội thánh lo nhà, lo việc làm trong xưởng; cả nhà là người Việt duy nhất trong thị trấn. Mùa đông đầu tiên, tuyết ngập tới bậu cửa sổ.'],
      ['Theo họ hàng sang Pháp', 'Một người chú từng học ở Paris đứng ra bảo lãnh.', { g: -3, b: -6, u: 2, lg: 2 }, 'Căn hộ hai phòng ở ngoại ô Paris cho chín người. Bọn trẻ học tiếng Pháp nhanh hơn người lớn học nghề.'],
      ['Dọn về California', 'Rời nơi được bảo trợ, về gần những người cùng cảnh.', { g: -3, b: -5, lg: 4, my: 4 }, 'Ba gia đình chung một căn nhà thuê, ai cũng làm ca đêm. Tết đầu tiên, cả xóm trọ góp tiền mua một con gà luộc cúng ông bà.'],
    ] },
  ],
  // 1989 (thẻ tuỳ chọn; nhà Ra đi có thêm biến cố "Thùng đồ và chuyến bay về"): không có con đi bộ đội tình nguyện để đón
  kh89: [
    { flags: GONE, choices: [
      ['Đọc tin rút quân trên báo cộng đồng', 'Quân Việt Nam rút khỏi Campuchia; người ta bàn chuyện cấm vận sắp nới.', { u: 1, lg: 2 }, 'Tháng 9.1989, đoàn quân cuối cùng rời Phnom Penh. Ở xứ người, câu chuyện trong các buổi họp mặt chuyển dần sang chuyện về thăm quê.'],
      ['Không bận tâm', 'Chuyện bên ấy; bên này còn lo cơm áo.', {}, 'Tin lướt qua trang báo cộng đồng.'],
    ] },
  ],
  // 2007: WTO nhìn từ xứ người: về mở xưởng, buôn hàng quê sang, cho con về học tiếng. Các thẻ năm 1980, 1986, 1995, 2025
  // của nhà này ở dưới, đứng đầu các bộ khác của cùng thẻ.
  wto07: [
    { flags: GONE, choices: [
      ['Về mở xưởng ở quê nhà', 'Hàng may mặc, đồ gỗ làm ở quê, bán sang Mỹ, châu Âu.', { b: 14, g: 2, d: 1, nn: 5, my: 3 }, 'Xưởng thuê người trong họ làm quản đốc. Giấy tờ, hàng mẫu đi về hai bờ đại dương mỗi tháng.'],
      ['Nhập hàng từ quê sang bán', 'Cà phê, nước mắm, bánh tráng cho các chợ người Việt.', { b: 10, g: 2, lg: 3, my: 4 }, 'Container đầu tiên cập bến sau một tháng trên biển. Trên kệ chợ người Việt, nhãn hàng ghi tên tỉnh quê.'],
      ['Cho con về quê học tiếng Việt', 'Một mùa hè ở quê: học chữ, học nấu ăn với bà con.', { b: -8, u: 5, lg: 5 }, 'Đứa con đời thứ bảy về lại với thứ tiếng Việt lơ lớ, và một cuốn sổ chép tay tên các cụ trong gia phả.'],
    ] },
  ],
  // Hiệp ước Nhâm Tuất nhượng ba tỉnh miền Đông; ba tỉnh miền Tây còn thuộc Đại Nam tới 1867, Bắc và Trung còn xa chiến sự.
  // Hoà ước buộc Đại Nam bồi thường bốn triệu đồng trong mười năm.
  nt62: [
    { regions: ['NW'], choices: [
      ['Đón người miền Đông chạy sang', 'Nhiều nhà ở Gia Định, Định Tường bỏ đất nhượng, sang ba tỉnh miền Tây.', { g: -6, u: 4, lg: 5, tr: 3 }, 'Người miền Đông sang ở nhờ, dạy chữ cho con cháu trong họ. Ai cũng biết ba tỉnh còn lại chẳng yên được lâu.'],
      ['Gửi thóc cho nghĩa quân Trương Định', 'Lén chở thóc sang Gò Công, nơi nghĩa quân chưa chịu giải giáp.', { g: -8, u: 5, ph: -8 }, 'Ghe thóc đi đêm. Quan triều đình làm ngơ, quan Tây thì bắt đầu dò hỏi.'],
      ['Than khóc rồi nộp thuế', 'Làm lễ cáo tổ tiên, rồi sống tiếp.', { lg: 3 }, 'Ruộng vẫn cày. Chuyện hiệp ước thành câu chuyện kể bên bếp.'],
    ] },
    { regions: ['B', 'T1', 'T2'], choices: [
      ['Đóng thuế đền chiến phí', 'Triều đình tăng thuế để trả khoản bồi thường cho Pháp và Tây Ban Nha.', { b: -6, u: 2, tr: 6 }, 'Rương bạc vơi đi. Quan huyện khen nhà đóng đủ, đóng sớm.'],
      ['Đón bà con Nam Kỳ chạy ra', 'Cho một nhà từ Gia Định chạy loạn ra ở nhờ.', { g: -5, d: 1, u: 4, lg: 4 }, 'Người khách kể về những đồn luỹ đã mất. Cả nhà ngồi nghe đến khuya.'],
      ['Than khóc rồi sống tiếp', 'Làm lễ cáo tổ tiên, rồi sống tiếp.', { lg: 3 }, 'Ruộng vẫn cày. Chuyện mất đất phương Nam thành câu chuyện kể bên bếp.'],
    ] },
  ],
  // Genève 1954 với một nhà ở phía nam vĩ tuyến 17 (Huế, Quảng Nam, Nam Bộ): không ai "di cư vào Nam" hay "ở lại miền
  // Bắc"; Hiệp định hẹn tổng tuyển cử tháng 7.1956 (không bao giờ diễn ra), bộ đội Việt Minh ở Nam tập kết ra Bắc.
  // Cùng thứ tự với thẻ gốc: theo chính quyền phía Nam / ở lại chờ / theo Việt Minh.
  gnv: [
    { regions: ['T2', 'NE', 'NW'], choices: [
      ['Đứng về chính quyền ở Sài Gòn', 'Không chờ tổng tuyển cử; nhận việc ở xã dưới chính quyền Quốc gia Việt Nam.', { b: -3, u: 2, qg: 15, vm: -15, my: 3 }, 'Lá cờ trên trụ sở xã đổi màu. Người tập kết đi rồi, xã có thêm những nhà vắng chồng, vắng con.'],
      ['Ở lại, chờ tổng tuyển cử 1956', 'Hiệp định hẹn hai năm sau thống nhất bằng một cuộc tổng tuyển cử.', { lg: 3 }, 'Tháng 7.1956 đến rồi qua; cuộc tổng tuyển cử không bao giờ diễn ra.'],
      ['Có người tập kết ra Bắc', 'Một người con theo bộ đội Việt Minh xuống tàu ra Bắc.', { d: -1, u: 3, vm: 15, qg: -12 }, 'Hẹn hai năm, thành hai mươi mốt năm. Người đi để lại ở quê một tấm ảnh và một lời hứa.', 'tapketS'],
    ] },
  ],
  // Cuộc di cư, cuộc tập kết 1954 (300 ngày tự do đi lại theo Hiệp định Genève). Điểm rẽ 5 đã chọn nơi dòng họ sống;
  // thẻ này hỏi một nhánh có đi phía bên kia không. Nhà miền Nam ở lại miền Nam: thẻ gốc (đón người di cư); nhánh tập kết
  // ra Bắc của họ đã hỏi ở thẻ Genève (VARIANT gnv).
  dc54: [
    // nhà phía nam vĩ tuyến 17 chọn Miền Bắc: tập kết. Người tập kết ở Nam Bộ, Liên khu V xuống tàu Ba Lan, Liên Xô ở
    // Cà Mau, Quy Nhơn ra Sầm Sơn; nhiều người để vợ con ở lại với lời hẹn hai năm.
    { from: ['T2', 'NE', 'NW'], regions: ['B'], choices: [
      ['Cả nhà cùng ra Bắc', 'Theo đơn vị đi tập kết; ruộng nhà gửi lại bà con.', { g: -12, b: -8, d: -2, vm: 12, qg: -15 }, 'Hẹn hai năm thành hai mươi mốt năm. Ngày về, ruộng cũ đã qua hai đời chủ, mộ ông bà phải hỏi người làng mới tìm ra.', 'tapketN'],
      ['Người đi, vợ con ở lại giữ đất', 'Chỉ người trong diện tập kết ra Bắc; gia đình bám quê.', { d: -3, b: -4, vm: 8, qg: -10, lg: 5 }, 'Người ở lại thành "gia đình tập kết": chiến dịch Tố Cộng đến gõ cửa trước, thư miền Bắc đến sau, rồi đứt hẳn mười năm.', 'nguoiDi54'],
    ] },
    // nhà miền Bắc chọn Miền Nam / Thành phần thứ ba: di cư, có để lại một nhánh giữ từ đường không
    { from: ['B', 'T1'], regions: ['NE'], choices: [
      ['Cả nhà đi, dựng lại ở khu định cư', 'Cùng người cùng làng, cùng xứ đạo xuống tàu ở Hải Phòng, lập ấp mới ở miền Nam.', { g: -6, d: 1, u: 3, lg: 3, qg: 5 }, 'Ấp mới đặt theo tên làng cũ ngoài Bắc; giọng nói, nhà thờ, cả cách gói bánh đều mang theo.', 'dicu'],
      ['Để một nhánh ở lại giữ từ đường', 'Ông bà và một người con ở lại quê; cả nhà còn lại vào Nam.', { g: -3, d: -1, u: 2, lg: 2, qg: 3 }, 'Hai nhánh họ cách nhau con sông Bến Hải; thư từ bặt dần, hai mươi mốt năm sau mới gặp lại.', 'tienNhanh'],
    ] },
    // nhà miền Bắc ở lại: tiễn một nhánh đi, hay cả nhà không đi
    { regions: ['B', 'T1'], choices: [
      ['Tiễn một nhánh họ di cư', 'Một nhánh họ xuống Hải Phòng lên tàu vào Nam.', { d: -1, u: 2, qg: 5, vm: -5 }, 'Hai nhánh họ cách nhau con sông Bến Hải; tin tức bặt dần, hai mươi mốt năm sau mới gặp lại.', 'tienNhanh'],
      ['Ở lại, giữ nhà', 'Cả nhà không đi; đất tổ, mồ mả còn đây.', { lg: 3, vm: 3 }, 'Nhà vẫn ở chỗ cũ. Mấy nhà hàng xóm bỏ trống, rồi có người mới đến ở.'],
    ] },
  ],
  // Cải cách ruộng đất nhìn từ một nhà miền Nam vừa tập kết ra Bắc: không có ruộng ở đây. Người tập kết được đưa về các
  // nông trường quốc doanh mới lập; con em họ học ở các trường học sinh miền Nam (từ 1954).
  cc53: [
    // nhà giàu nhất làng, mà biến cố "Đội cải cách sắp về làng" (cards2.ts x-diachu53) sẽ gọi tên (cùng điều kiện: quê
    // miền Bắc, theo Miền Bắc, nhiều bạc; chốt lúc quyết định): không thể khai là bần nông được chia ruộng. Cả ba lựa chọn
    // là việc nhà làm TRƯỚC khi đội về (giữ ruộng chờ xét, hiến ruộng, giảm tô): quy thành phần, mất ruộng, sửa sai là
    // chuyện của biến cố ngay sau, nên kết cục ở đây không nói trước. Cùng thứ tự nghĩa với thẻ gốc (bản lưu cũ đọc theo bộ
    // này): chịu để đội xét / tự giao ruộng / phần của nông dân. Đợt giảm tô ở vùng tự do là 1953 – 1954; Hà Nội, phần lớn
    // Nam Định giảm tô sau khi tiếp quản 1954, nên lời không đề năm.
    { special: 'x-diachu53', choices: [
      ['Giữ ruộng, chờ đội về', 'Ruộng do mấy đời tậu được; chưa bán, chưa hiến, chờ xem đội về xét thế nào.', { u: -2, vm: -8, lg: -6 }, 'Mùa ấy nhà vẫn cày cấy như mọi năm, nhưng tá điền không còn đến chào, và nông hội bắt đầu ghi từng sào ruộng, từng con trâu của nhà.'],
      ['Hiến ruộng trước khi đội về', 'Tự nguyện giao phần lớn ruộng cho nông hội, mong được xét nhẹ.', CARD.cc53[2][1][2], 'Nông hội nhận ruộng, ghi tên nhà vào sổ hiến điền. Còn nhà thuộc thành phần nào thì phải chờ đội về mới xét.'],
      ['Giảm tô, thoái tô cho người cấy rẽ', 'Trước khi đội cải cách về, nông hội phát động giảm tô: nhà có ruộng cho cấy rẽ phải hạ tô và trả lại phần tô đã thu quá mức.', { g: -8, b: -6, vm: 6, lg: 4 }, 'Tá điền nhận lại thóc, nông hội ghi tên nhà vào sổ. Nhưng nhà vẫn nhiều ruộng nhất làng, và đội cải cách sắp về.'],
    ] },
    { from: ['T2', 'NE', 'NW'], regions: ['B'], choices: [
      ['Về nông trường khai hoang', 'Người tập kết được đưa về các nông trường quốc doanh mới lập.', { g: 4, b: -2, u: 2, vm: 8 }, 'Đất đồi cằn hơn ruộng quê. Mỗi mùa gặt, cả đội lại nói chuyện về Nam.'],
      ['Gửi con vào trường học sinh miền Nam', 'Con em người tập kết được Nhà nước nuôi dạy ở các trường riêng.', { d: -1, u: 4, vm: 10 }, 'Bọn trẻ lớn lên ở trường nội trú; nói giọng Nam với nhau, giọng Bắc với thầy cô.'],
      ['Đứng ngoài các buổi đấu tố', 'Đội cải cách về các làng quanh khu ở; nhà không có ruộng ở đây.', { u: -1, vm: -3, lg: 2 }, 'Cả nhà chỉ nghe kể về những buổi đấu tố ở làng bên, và học cách không hỏi thêm.'],
    ] },
  ],
  // Sắp xếp tỉnh 2025 (từ 1.7.2025, Nghị quyết 202/2025/QH15): Hà Nội, Huế, Nghệ An nằm trong 11 tỉnh thành giữ nguyên;
  // TP Hồ Chí Minh (nhận Bình Dương, Bà Rịa – Vũng Tàu) và Cần Thơ (nhận Sóc Trăng, Hậu Giang) giữ tên. Cấp huyện bỏ, xã
  // nhập lại ở mọi nơi. Nam Định (vào Ninh Bình), Quảng Nam (vào Đà Nẵng), Tiền Giang (vào Đồng Tháp): thẻ gốc.
  st25: [
    { flags: GONE, choices: [
      ['Ghi địa chỉ mới của quê', 'Cả nước còn 34 tỉnh, thành; cấp huyện bỏ, xã nhập lại. Con cháu ở xứ người dò lại địa chỉ quê.', { nn: 2, lg: 2 }, 'Phong bì gửi về quê ghi địa chỉ mới; tên huyện cũ chỉ còn trong lời ông bà kể.'],
      ['Giữ tên làng cũ trong gia phả', 'Chép lại tên xã, tên huyện cũ cho con cháu bên này còn tìm được đường về.', { u: 2, lg: 3 }, 'Gia phả dòng họ có thêm một trang, viết bằng hai thứ tiếng.'],
    ] },
    { homes: ['hn', 'hue', 'na'], choices: [
      ['Giữ nếp như cũ', 'Tỉnh không sáp nhập; chỉ cấp huyện bỏ đi, xã nhập lại.', { nn: 3, lg: 2 }, 'Tên tỉnh trên căn cước giữ nguyên; tên xã thì đổi, phải học thuộc lại.'],
      ['Ghi tên xã cũ vào gia phả', 'Xã quê nhập vào xã khác; tên làng cũ chép lại cho con cháu.', { u: 2, lg: 3 }, 'Gia phả dòng họ có thêm một trang.'],
    ] },
    { homes: ['sg', 'ct'], choices: [
      ['Đón thêm tỉnh bạn', 'Tỉnh khác nhập vào; tên quê vẫn giữ.', { nn: 3, lg: 2 }, 'Tên quê trên căn cước giữ nguyên; tỉnh rộng ra gấp mấy lần, tên phường thì đổi.'],
      ['Ghi tên phường cũ vào gia phả', 'Phường cũ nhập vào phường khác; tên cũ chép lại.', { u: 2, lg: 3 }, 'Gia phả dòng họ có thêm một trang.'],
    ] },
  ],
  // Một nhánh đã đi trước (lý lịch 1978: "Tìm đường ra đi"), cả nhà còn ở lại: người tới nơi gửi thư, gửi tiền, và từ năm
  // 1979 bảo lãnh được theo Chương trình Ra đi có trật tự (ODP, thoả thuận UNHCR – Việt Nam tháng 5.1979). Cùng thứ tự
  // với thẻ gốc: cả nhà đi / ở lại / một đường khác. Nhà họ Lý đi "bán chính thức" năm 1979 là cả nhà đã ra đi: năm 1980
  // họ ở bên kia (bộ cờ ly79Di).
  tn80: [
    // nhà đã di tản: làn sóng thuyền nhân nhìn từ bên kia: bảo lãnh đoàn tụ theo ODP (thoả thuận UNHCR – Việt Nam tháng
    // 5.1979), đón người thân từ trại tị nạn (Pulau Bidong, 1978 – 1991), gửi quà cho người ở lại
    { flags: ['ditan'], choices: [
      ['Bảo lãnh người thân theo diện đoàn tụ', 'Nộp hồ sơ theo Chương trình Ra đi có trật tự (ODP, từ 1979) cho ông bà, cô chú còn ở quê.', { b: -4, u: 2, my: 6, nn: 3 }, 'Hồ sơ đi qua hai chính phủ và nhiều năm chờ. Năm 1984, ông bà xuống sân bay với hai cái va li và một túi thuốc bắc.'],
      ['Gửi tiền đón em ở trại tị nạn', 'Người em út vượt biển tới Pulau Bidong; gửi tiền, gửi giấy bảo trợ vào trại.', { b: -10, d: 1, my: 4, lg: 3 }, 'Mười một tháng ở trại, em mới được nhận đi định cư. Ra đón ở sân bay, cả nhà suýt không nhận ra: gầy rộc, đen sạm, cười như người lớn.'],
      ['Gửi thùng quà về cho người ở lại', 'Thuốc tây, vải, bột ngọt; ở quê bán đi đong gạo.', { b: -6, u: 3, lg: 5, nn: 3 }, 'Thùng quà đi ba tháng mới tới, đóng thuế xong còn hơn nửa. Ở quê, họ hàng bán dần từng lọ thuốc, từng xấp vải để qua mùa giáp hạt.'],
    ] },
    // nhà họ Lý đã đi "bán chính thức" năm 1979 (cả nhà, biến cố x-ly79): năm 1980 còn ở trại Hồng Kông, hay vừa được
    // nhận sang Canada. Trại ở Hồng Kông là trại mở tới tháng 7.1982: người tị nạn được ra phố làm thuê trong lúc chờ.
    // Cùng thứ tự với bộ của nhà di tản: bảo lãnh / chuyện của chính nhà ở trại / gửi về cho người ở lại.
    { flags: ['ly79Di'], choices: [
      ['Bảo lãnh người thân còn ở quê', 'Vừa được nhận sang Canada; nộp giấy bảo lãnh ông bà, cô chú còn ở quê theo diện đoàn tụ (ODP, từ 1979).', { b: -4, u: 2, my: 6, nn: 3 }, 'Hồ sơ đi qua hai chính phủ và nhiều năm chờ. Năm 1986, ông bà xuống sân bay Toronto giữa mùa tuyết, tay ôm cuốn gia phả chép tay.'],
      ['Đi làm trong lúc chờ ở trại', 'Trại ở Hồng Kông còn là trại mở: người lớn ra phố làm công xưởng, chờ phái đoàn các nước gọi tên.', { b: 5, u: 1, my: 4 }, 'Tiền công xưởng nhựa, xưởng may đủ mua thêm gạo và tem thư. Hơn một năm sau, phái đoàn Canada gọi tên cả nhà.'],
      ['Gửi thư, gửi quà về cho họ hàng', 'Báo tin cả nhà đã tới nơi; gửi về ít tiền, ít thuốc cho họ hàng ở lại.', { b: -6, u: 3, lg: 5, nn: 3 }, 'Lá thư đầu tiên từ Hồng Kông về tới quê sau hai tháng. Họ hàng đọc đi đọc lại rồi cất kỹ; ở phố cũ, mấy nhà người Hoa quen cũng đã đi hết.'],
    ] },
    { after: ['x:x-lylich78=2'], choices: [
      ['Cả nhà theo đường người đi trước', 'Người đi trước gửi về tên chủ ghe, nơi đón; bán nhà mua chỗ.', { b: -10, g: -8, d: -3, u: -3, nn: -20, my: 15 }, 'Lần này cả nhà đi, theo đường dây người đi trước đã dò. Ghe tới Pulau Bidong sau sáu ngày; ở trại đã có thư của người đi trước, ghi sẵn địa chỉ bảo lãnh.', 'vuotbien'],
      ['Ở lại, chờ thư', 'Sống bằng sổ gạo và những lá thư từ trại tị nạn.', { g: -6, nn: 5 }, 'Thư về đều đặn. Ở nhà vẫn xếp hàng mua gạo, nhưng biết người đi đã tới nơi.'],
      ['Cả nhà làm đơn đi diện đoàn tụ', 'Người đi trước đã tới nơi, đứng ra bảo lãnh cả nhà theo Chương trình Ra đi có trật tự (ODP).', { d: -1, u: -2, nn: -5, my: 8 }, 'Hồ sơ đi qua nhiều văn phòng và mấy năm chờ phỏng vấn. Rồi cả nhà lên một chuyến bay rời Tân Sơn Nhất, không phải một chiếc ghe; từ đường để lại cho họ hàng trông nom.', 'odp'],
    ] },
    // đường biển theo nơi dòng họ đang sống (cùng thứ tự, cùng cờ, cùng hiệu ứng với thẻ gốc; miền Trung: thẻ gốc). Miền
    // Bắc: ghe từ Hải Phòng, Quảng Ninh men bờ biển lên Hồng Kông; nhiều người được Anh nhận. Miền Nam: ghe ra từ các cửa
    // biển miền Tây, tới các đảo của Malaysia, Indonesia; trại Galang (Indonesia) mở năm 1979.
    { regions: ['B', 'T1'], choices: [
      ['Cả nhà vượt biên', 'Bán hết nhà cửa, mua chỗ cho cả nhà trên một chiếc ghe đi Hồng Kông.', CARD.tn80[2][0][2], 'Ghe men theo bờ biển gần ba tuần mới tới Hồng Kông; có người trong nhà không tới nơi. Sau nhiều tháng ở trại, cả nhà được nhận đi định cư; lá thư đầu tiên gửi về cho họ hàng ở quê kèm tấm ảnh chụp trước căn nhà thuê.', 'vuotbien'],
      CARD.tn80[2][1],
      ['Gửi một người đi, giữ phần còn lại', 'Dồn tiền cho một người con.', CARD.tn80[2][2][2], 'Người ấy tới Hồng Kông, rồi được nhận sang Anh. Thùng đồ đầu tiên về năm 1983.', 'guiDi'],
    ] },
    { regions: ['NE', 'NW'], choices: [
      ['Cả nhà vượt biên', 'Bán hết nhà cửa, mua chỗ cho cả nhà trên một chiếc ghe ra từ cửa biển miền Tây.', CARD.tn80[2][0][2], 'Ghe lênh đênh năm ngày mới dạt vào một hòn đảo của Indonesia, rồi cả nhà được đưa về trại Galang; có người trong nhà không tới bờ. Gần một năm ở trại, cả nhà được nhận đi định cư; lá thư đầu tiên gửi về cho họ hàng ở quê kèm tấm ảnh chụp trước căn nhà thuê.', 'vuotbien'],
      CARD.tn80[2][1], CARD.tn80[2][2],
    ] },
  ],
  // 30.4.1975 với một nhà đang sống ở miền Bắc: không di tản, không đón quân vào thành phố mình. Nhà đã di cư vào Nam
  // năm 1954 đang ở miền Nam: bộ gốc (di tản, trình diện, đón quân).
  sg75: [
    // nhà miền Nam tập kết ra Bắc: về lại quê
    { from: ['T2', 'NE', 'NW'], regions: ['B'], choices: [
      ['Về quê tìm người thân', 'Lên xe về Nam sau hai mươi mốt năm tập kết.', { b: -6, u: 3, lg: 4, nn: 3 }, 'Làng cũ còn đó, người cũ còn một nửa. Có người mừng, có người ngượng ngùng, có người không nhận ra nhau.', 'seek75'],
      ['Chờ con về từ chiến trường', 'Cả nhà ngóng tin người đi bộ đội.', { d: -1, vm: 5, nn: 5 }, 'Có người về, có nhà chỉ nhận giấy báo tử.'],
      ['Làm cỗ mừng thống nhất', 'Treo cờ, mời cả xóm.', { g: -4, lg: 5, vm: 6, nn: 6 }, 'Cả xóm ăn mừng. Ai cũng tin những ngày khó nhất đã qua.'],
    ] },
    // nhà miền Bắc đã tiễn một nhánh di cư năm 1954 (thẻ di cư, bộ "ở lại" chỉ số 0): vào Nam tìm nhánh ấy
    { regions: ['B', 'T1'], after: ['dc54=0'], choices: [
      ['Vào Nam tìm người thân', 'Lên xe vào Nam tìm nhánh họ di cư từ năm 1954.', { b: -6, u: 3, lg: 4, nn: 3 }, 'Hai nhánh họ gặp lại sau hai mươi mốt năm. Có người mừng, có người ngượng ngùng.', 'seek75'],
      ['Chờ con về từ chiến trường', 'Cả nhà ngóng tin người đi bộ đội.', { d: -1, vm: 5, nn: 5 }, 'Có người về, có nhà chỉ nhận giấy báo tử.'],
      ['Làm cỗ mừng thống nhất', 'Treo cờ, mời cả xóm.', { g: -4, lg: 5, vm: 6, nn: 6 }, 'Cả xóm ăn mừng. Ai cũng tin những ngày khó nhất đã qua.'],
    ] },
    // không nhánh nào di cư: vào Nam là đi tìm tin những người đã đi chiến trường ("đi B")
    { regions: ['B', 'T1'], choices: [
      ['Vào Nam tìm tin người đi B', 'Lên xe vào Nam hỏi tin những người con, người cháu đã đi chiến trường.', { b: -6, u: 3, lg: 3, nn: 3 }, 'Có người tìm được đơn vị cũ, có người chỉ tìm thấy một cái tên trên bia. Cả nhà thắp hương ở từng hàng mộ không tên.'],
      ['Chờ con về từ chiến trường', 'Cả nhà ngóng tin người đi bộ đội.', { d: -1, vm: 5, nn: 5 }, 'Có người về, có nhà chỉ nhận giấy báo tử.'],
      ['Làm cỗ mừng thống nhất', 'Treo cờ, mời cả xóm.', { g: -4, lg: 5, vm: 6, nn: 6 }, 'Cả xóm ăn mừng. Ai cũng tin những ngày khó nhất đã qua.'],
    ] },
    // nhà theo thành phần thứ ba (luôn ở miền Nam sau 1954): không làm cho chính quyền cũ, nên "ở lại" là chờ cái hội
    // đồng ba thành phần Điều 12 Hiệp định Paris hẹn, không phải đi trình diện. Cùng thứ tự: di tản / ở lại / đón quân.
    { picks: ['thuba'], choices: [
      ['Di tản', 'Lên tàu, lên trực thăng, ra biển.', { g: -18, b: -15, d: -3, u: -5, qg: 5, my: 15, nn: -20 }, 'Guam, rồi California. Dòng họ bắt đầu lại từ số không, bằng tiếng Anh.', 'ditan'],
      ['Ở lại, chờ hoà hợp', 'Tin lời Hiệp định Paris về một hội đồng hoà giải, hoà hợp dân tộc có cả thành phần thứ ba.', { b: -4, u: -2, lg: 3, nn: 3 }, 'Trưa 30 tháng Tư, ông Dương Văn Minh tuyên bố đầu hàng; hội đồng ba thành phần không bao giờ ra đời. Vài người quen được mời vào Mặt trận Tổ quốc, phần đông những người từng xuống đường đòi hoà bình lặng lẽ về nhà.'],
      ['Đón quân giải phóng', 'Treo cờ, mở cửa.', { u: 4, vm: 12, nn: 15, qg: -15 }, 'Dòng họ có người vào uỷ ban quân quản phường.'],
    ] },
  ],
  // Năm 1995 (bình thường hoá Việt – Mỹ): dòng họ đã ra đi nhìn về quê; nhà ở lại có người ở nước ngoài thì nhận kiều
  // hối. Đã về thăm quê lần đầu năm 1989 (x-kieuhoi89) thì lần này không còn là "lần đầu".
  hn95: [
    { picks: ['radi'], after: ['x:x-kieuhoi89=1'], choices: [
      ['Đưa con cháu về thăm quê', 'Lần này về cả nhà; con cháu sinh ở xứ người lần đầu thấy làng.', { b: -8, u: 4, my: 5, lg: 6, nn: 3 }, 'Bọn trẻ nói tiếng Việt lơ lớ, ông bà ở quê vẫn khen. Mộ tổ có thêm tấm bia ghi tên cả hai nhánh.', 'kieuhoi'],
      ['Về nước làm ăn', 'Lệnh cấm vận vừa bỏ; mở văn phòng đại diện ở quê nhà.', { b: 12, g: -2, nn: 5, my: 5 }, 'Giấy phép mất hai năm, đối tác đổi ba lần. Container đầu tiên đi Mỹ năm 2001.'],
    ] },
    { picks: ['radi'], choices: VISIT95 },
    // cả nhà đã ra đi (di tản, "bán chính thức", vượt biển, diện đoàn tụ): chính họ là "thân nhân ở nước ngoài", không
    // phải người nhận tiền
    { flags: GONE, choices: VISIT95 },
    // một người con (1980), một nhánh (1978) đã đi, cả nhà ở lại: nhận kiều hối
    { flags: ['guiDi', 'lylichDi'], choices: [
      ['Nhận tiền từ thân nhân ở nước ngoài', 'Người đi trước gửi tiền về, rồi về thăm quê.', { b: 15, u: 2, my: 10, lg: 3 }, 'Nhà sửa, mộ tổ xây lại. Hai nhánh họ gặp nhau sau nhiều năm xa cách.', 'kieuhoi'],
      ['Mở công ty xuất khẩu', 'Thị trường mở.', { b: 12, g: -2, nn: 5, my: 5 }, 'Container đầu tiên đi Mỹ năm 2001.'],
    ] },
  ],
  /* ---- Điểm rẽ vừa chọn không bị hỏi lại: thẻ đầu chương hỏi "làm thế nào" trên đường đã chọn ---- */
  cv85: [
    { picks: ['canvuong'], choices: [
      ['Bán ruộng mua gươm, lập đội nghĩa binh', 'Cả họ theo nghĩa quân lên núi.', { g: -12, d: -6, b: -8, u: 11, tr: 15, ph: -20 }, 'Cả họ lên rừng. Tên dòng họ đi vào các bài vè Cần Vương.', undefined, 'theoCV85'],
      ['Gửi con trai cả theo nghĩa quân, ở nhà nuôi quân', 'Một người đi, cả nhà ở lại làm ra thóc gạo cho nghĩa quân.', { g: -8, d: -2, b: -4, u: 7, tr: 10, ph: -12 }, 'Người con theo nghĩa quân lên núi; ở nhà, mỗi mùa gặt lại có gánh thóc đi đêm.', undefined, 'theoCV85'],
      ['Giấu lương cho nghĩa quân trong nhà thờ họ', 'Thóc, muối cất dưới bệ thờ, chờ người của nghĩa quân đến lấy.', { g: -6, u: 5, tr: 6, ph: -8, lg: 3 }, 'Thóc nằm dưới bệ thờ, chờ người đến lấy vào những đêm không trăng. Lính đồn khám hai lần, không thấy.', undefined, 'theoCV85'],
    ] },
  ],
  dd05: [
    { picks: ['dongdu'], choices: [
      ['Bán ruộng lo tiền đường cho một người nữa', 'Thêm một người trong họ theo sang Nhật.', { g: -8, b: -12, d: -1, u: 7, ph: -12, nh: 8 }, 'Thư từ Tokyo về được hai năm rồi tắt. Năm 1909 cả hai bị trục xuất, lưu lạc sang Xiêm.', undefined, 'dongDu05'],
      ['Quyên tiền trong họ cho hội', 'Đi từng nhà trong họ, góp bạc gửi sang Nhật.', { b: -8, u: 4, ph: -6 }, 'Bạc đi theo đường dây của hội. Mật thám lập hồ sơ về dòng họ.'],
      ['Ở lại trong nước giữ đường dây', 'Đưa đón người xuất dương qua cửa biển, giấu thư từ.', { b: -3, u: 4, ph: -8, lg: 2 }, 'Ghe đánh cá chở người ra tàu buôn trong đêm. Hai lần suýt bị bắt ở cửa biển.'],
    ] },
  ],
  dk07: [
    { picks: ['duytan'], choices: [
      ['Mở thêm lớp tối', 'Dạy chữ quốc ngữ cho người làm thuê, người buôn bán sau giờ làm.', { b: -2, u: 5, ph: -5, lg: 4 }, 'Lớp tối đông hơn lớp ngày. Trường đóng cửa sau chín tháng, nhưng mấy chục người đã đọc được báo.'],
      ['Soạn sách, cổ động cắt tóc ngắn', 'Chép bài ca, in sách quốc ngữ cho trường.', { b: -4, u: 4, ph: -6 }, 'Sách bị thu sau khi trường đóng cửa. Vài bản chép tay còn giữ trong họ.'],
    ] },
  ],
  cs30: [
    { picks: ['cs'], choices: [
      ['Nhà thành nơi in truyền đơn', 'Máy in xoay tay giấu dưới hầm thóc.', { b: -3, u: 4, vm: 15, ph: -15 }, 'Truyền đơn in đêm, sáng ra đã có ở chợ huyện. Mật thám đến hỏi ba lần.'],
      ['Đưa em trai vào chi bộ', 'Một người em được kết nạp.', { d: -1, u: 3, vm: 15, ph: -12 }, 'Chi bộ làng có thêm một người trẻ. Từ đó nhà có hai người phải giữ bí mật.', undefined, 'vaoDang30'],
    ] },
  ],
  yb30: [
    { picks: ['qdd'], choices: [
      ['Theo anh em đánh đồn Yên Bái', 'Người trong họ nhận phần việc trong đêm khởi nghĩa.', { d: -2, ph: -20 }, 'Khởi nghĩa tan sau vài giờ. Người ấy bị bắt; dòng họ giữ tấm ảnh trong hộp gỗ.'],
      ['Giấu người, đốt sổ sách', 'Sau khi khởi nghĩa vỡ, nhà thành chỗ trốn của đồng chí.', { g: -4, u: 4, ph: -10 }, 'Danh sách đảng viên cháy trong bếp. Hai người trốn trên gác thóc đến khi lên được biên giới.'],
    ] },
  ],
  ng45: [
    { picks: ['vm'], choices: [
      ['Mở kho thóc cứu đói', 'Phát thóc cho làng, không bán.', { g: -20, u: 14, vm: 10, lg: 20 }, 'Không ai trong làng chết đói mùa đó. Tên dòng họ được ghi ở đình.', undefined, 'khoThoc45'],
      ['Dẫn đoàn người giành chính quyền huyện', 'Người của họ đi đầu đoàn người kéo về huyện lỵ.', { d: -1, u: 8, vm: 25, qg: -10, lg: 8 }, 'Dòng họ có người trong uỷ ban nhân dân đầu tiên.', undefined, 'cuopCQ45'],
      ['Giữ an ninh làng', 'Lập đội tự vệ canh kho thóc những ngày giao thời.', { u: 5, vm: 8, lg: 6 }, 'Làng qua những ngày tháng Tám không mất một hạt thóc, không đổ máu.'],
    ] },
  ],
  el49: [
    { picks: ['qg'], choices: [
      ['Nhận chức ở toà tỉnh', 'Vào làm công chức Quốc gia Việt Nam.', { b: 10, u: 1, qg: 20, ph: 8, vm: -15 }, 'Lương tháng đều, nhưng trong họ bắt đầu chia hai lối.'],
      ['Cho con vào trường sĩ quan', 'Một người con theo học trường võ bị của Quân đội Quốc gia.', { d: -1, b: 4, u: 3, qg: 18, vm: -12 }, 'Người con ra trường với cấp hiệu thiếu uý. Quân phục vẫn may theo kiểu Pháp.'],
      ['Làm việc ở công sở, giữ thư với họ hàng bên kia', 'Không bỏ việc, cũng không cắt đứt với người trong họ ở chiến khu.', { b: 4, qg: 8, vm: 2, lg: 3 }, 'Thư đi qua người buôn chuyến. Mỗi lần có tin, cả nhà đọc rồi đốt.'],
    ] },
  ],
  // 1978 ngoài Sài Gòn – Chợ Lớn (thẻ tới nhà này vì một biến cố riêng gắn vào, vd. tờ khai lý lịch): không nói nhà có
  // cửa hàng ở Chợ Lớn. Cải tạo công thương ở chợ tỉnh, cùng thứ tự và cùng giá với bộ gốc.
  ct78: [
    { regions: ['T2', 'NW'], choices: [
      ['Bị kiểm kê, mất sạp hàng', 'Nhà có sạp hàng ở chợ tỉnh.', { b: -25, g: -5, u: -5, nn: -15 }, 'Sạp hàng thành quầy mậu dịch.'],
      ['Giao nộp sớm, xin việc nhà nước', 'Chủ động hợp tác.', { b: -6, nn: 8 }, 'Làm nhân viên ở cửa hàng mậu dịch.'],
      ['Giấu vàng, chuẩn bị đi', 'Chôn vàng, tìm đường.', { b: -5, nn: -10 }, 'Vàng này mua được chỗ trên ghe năm 1980.'],
    ] },
  ],
  // 1965, nhà sống ở phía nam vĩ tuyến 17: không có hợp tác xã, không có "Ba đảm đang"; đàn bà giữ sạp hàng, giữ ruộng giữa
  // vùng giành giật, hay bỏ làng ra thành phố. Cùng thứ tự nghĩa với bộ gốc: gánh việc / chịu sức ép chiến sự / đưa con đi.
  bdd65: [
    { regions: ['T2', 'NE', 'NW'], choices: [
      ['Giữ sạp hàng ngoài chợ', 'Chồng con đi lính; đàn bà trong nhà buôn bán nuôi cả họ.', { b: 6, u: 1 }, 'Sạp hàng nuôi được ba đứa cháu ăn học. Tin từ mặt trận về chợ nhanh hơn về nhà.'],
      ['Giữ ruộng giữa hai làn đạn', 'Ngày quân bên này về, đêm quân bên kia về; ruộng vẫn phải cấy.', { g: 4, u: -1, lg: 3 }, 'Thuế đóng cho cả hai bên. Mùa nào gặt được thì gặt.'],
      ['Bỏ làng ra thành phố', 'Làng thành vùng oanh kích tự do; gánh con ra tỉnh.', { g: -8, b: -2, d: 1, lg: -4 }, 'Căn chòi lợp tôn ở ven đô. Người mẹ đi giặt thuê, lũ trẻ bán báo.'],
    ] },
  ],
  dm86: [
    { flags: GONE, choices: [
      ['Hùn vốn cho người nhà mở tiệm', 'Đổi Mới cho làm ăn tư nhân; gửi tiền về cho một người em họ ở quê mở cửa hàng, lời chia đôi.', { b: 8, u: 2, lg: 4, nn: 6 }, 'Tiệm tạp hoá đứng tên người em họ, vốn từ bên này. Năm 1990, thư về kể tiệm có thêm cái tủ lạnh và chiếc xe máy đầu tiên trong xóm.'],
      ['Mở tiệm ở khu phố người Việt', 'Một tiệm phở, tiệm may hay tiệm sửa xe giữa những người cùng cảnh.', { b: 14, g: 4, d: 1, my: 4 }, 'Tiệm mở bảy ngày một tuần, cả nhà thay nhau đứng quầy. Mười năm sau trả xong nợ nhà.'],
      ['Chờ xem, chưa tin', 'Báo chí cộng đồng chia rẽ: đổi mới thật hay chỉ là đổi giọng.', { b: 2, u: -1, nn: -4 }, 'Hội đồng hương họp mấy buổi, cãi nhau mấy buổi. Quà vẫn gửi về cho họ hàng, nhưng chưa ai dám về.'],
    ] },
    { picks: ['doimoi'], choices: [
      ['Mở hiệu buôn, khoán sản', 'Làm ăn tư nhân ngay khi được phép.', { b: 20, g: 8, u: 4, nn: 8 }, 'Năm 1990 có xe máy đầu tiên trong làng.', 'dmBiz'],
      ['Mở xưởng nhỏ', 'Vài cái máy may, vài người thợ trong họ.', { b: 12, g: 2, d: 1, nn: 6 }, 'Xưởng nhận gia công cho hợp tác xã, rồi cho thương lái. Mười năm sau có giấy phép xuất khẩu.'],
      ['Nhận khoán ruộng', 'Từ khoán sản phẩm đến Khoán 10 (1988), ruộng giao cho từng hộ.', { g: 12, b: 3, nn: 5, lg: 3 }, 'Vụ đầu tiên, nhà thừa thóc. Năm 1989 Việt Nam xuất khẩu gạo trở lại.'],
    ] },
  ],
  /* ---- Thẻ cả nước, nơi lựa chọn gốc không hợp với vùng ---- */
  // Nghệ An (Liên khu IV) là vùng tự do suốt kháng chiến: không ai "tản cư ra vùng tự do" hay "ở vùng tạm chiếm".
  tk46: [
    { regions: ['T1'], choices: [
      ['Đón người tản cư từ thành phố', 'Nhà rộng cho mấy gia đình Hà Nội, Vinh tản cư ở nhờ.', { g: -8, u: 6, vm: 12, lg: 5 }, 'Người thành phố ở nhờ dạy con cháu trong họ đọc báo, hát bài mới. Chín năm sau họ về, để lại một cây đàn.'],
      ['Góp lương cho Liên khu IV', 'Nộp thóc nuôi quân, gửi trai tráng đi dân quân.', { g: -10, d: -1, u: 5, vm: 15, ph: -10 }, 'Thóc nhà đi theo những đoàn dân công vào mặt trận Bình – Trị – Thiên.'],
      ['Chia đôi họ', 'Một nhánh theo bộ đội đi xa, một nhánh ở lại giữ ruộng.', { g: -6, b: -2, d: -1, vm: 5 }, 'Hai nhánh viết thư cho nhau qua trạm giao liên; chín năm sau mới ngồi chung mâm.', 'chiadoi46', 'chiaDoi46'],
    ] },
  ],
  // Điện Biên Phủ: dân công đi từ Việt Bắc, Liên khu III, IV. Nghệ An ở vùng tự do; Huế, Quảng Nam, Nam Bộ ở quá xa Tây
  // Bắc: kháng chiến tại chỗ cầm chân quân Pháp (Liên khu V chặn cuộc hành quân Atlante đầu năm 1954).
  dbp: [
    { regions: ['T1'], choices: [
      ['Đi dân công Điện Biên', 'Cả nhánh họ gánh gạo, đẩy xe thồ lên Tây Bắc.', { g: -10, d: -2, b: -4, u: 11, vm: 20 }, 'Về với chiếc xe thồ đã mòn và câu chuyện kể suốt đời.'],
      ['Đóng thuế nông nghiệp', 'Nộp thóc theo quy định vùng tự do.', { g: -8, vm: 8 }, 'Thóc của dòng họ đi lên Điện Biên bằng xe của người khác.'],
      ['Ở nhà giữ làng, nghe tin chiến thắng', 'Người già, trẻ nhỏ ở lại giữ ruộng.', { lg: 3 }, 'Ngày 7 tháng 5, loa xã đọc tin chiến thắng; cả làng đốt đuốc mừng.'],
    ] },
    { regions: ['T2', 'NE', 'NW'], choices: [
      ['Tiễn con vào bộ đội địa phương', 'Mặt trận ở xa; ở quê, bộ đội cầm chân quân Pháp.', { d: -2, u: 7, vm: 15 }, 'Người con đi đánh đồn ở quê. Tin Điện Biên đến qua đài, cả đơn vị reo hò.'],
      ['Góp thóc cho vùng tự do', 'Nộp thóc cho kháng chiến tại chỗ.', { g: -8, vm: 8 }, 'Thóc của dòng họ nuôi bộ đội ở quê, để những đơn vị khác lên được Tây Bắc.'],
      ['Ở vùng Pháp, không liên quan', 'Nghe tin qua đài.', { qg: 3, vm: -5 }, 'Tin Điện Biên Phủ đến qua báo, qua đài. Ở phố, người ta bàn tán, rồi lo chuyện đất nước sắp chia đôi.'],
    ] },
  ],
  // Tết Mậu Thân nhìn từ miền Bắc: không đánh trên đường phố mình; đài báo tin, nhà lại tiễn người đi B, bom Mỹ vẫn
  // rơi trên miền Bắc tới lệnh ngừng ném bom phía bắc vĩ tuyến 20 (31.3.1968).
  mt68: [
    { regions: ['B', 'T1'], choices: [
      ['Nghe tin Tết Mậu Thân qua đài', 'Đài Tiếng nói Việt Nam đọc tin chiến sự suốt những ngày Tết.', { u: 1, vm: 3 }, 'Cả xóm tụ quanh chiếc loa. Tin vui, tin dữ đến cùng một lúc.'],
      ['Tiễn thêm một người đi B', 'Người con thứ lên đường vào Nam theo đường Trường Sơn.', { d: -2, u: 6, vm: 12 }, 'Lá thư đầu tiên từ chiến trường về sau năm tháng. Mẹ cất nó trong hộp trầu.'],
      ['Ăn Tết ở nơi sơ tán', 'Đào thêm hầm; máy bay Mỹ vẫn có thể quay lại bất cứ lúc nào.', { g: -3, b: -2, d: 1 }, 'Cái Tết thứ ba ở nơi sơ tán. Trẻ con quen tiếng kẻng báo động hơn tiếng pháo.'],
    ] },
  ],
  // Huế, Quảng Nam: không phải Tây Nguyên. Ia Drang, Mỹ Lai đến với nhà ven biển qua người chạy loạn (thẻ tuỳ chọn);
  // mùa hè 1972 người Quảng Trị chạy vào Huế, Đà Nẵng; tháng 3.1975 Huế, Đà Nẵng mất trong hai tuần sau Buôn Ma Thuột.
  id65: [
    { homes: ['hue', 'qn'], regions: ['T2'], scope: '', choices: [
      ['Đón họ hàng từ Pleiku xuống', 'Người trong họ làm rẫy ở Tây Nguyên tản cư về đồng bằng ở nhờ.', { g: -6, u: 3, lg: 4 }, 'Nhà chật thêm mấy miệng ăn. Người trên rẫy kể về trực thăng và những trận pháo đêm.'],
      ['Nghe tin qua đài, giữ ruộng', 'Trận đánh ở xa; đồng bằng vẫn cấy hái.', {}, 'Tin Ia Drang đến qua đài Sài Gòn và đài Giải phóng, mỗi bên kể một kiểu.'],
    ] },
  ],
  ml68: [
    { homes: ['hue', 'qn'], regions: ['T2'], scope: '', choices: [
      ['Nghe người tị nạn kể chuyện Sơn Mỹ', 'Người từ Quảng Ngãi chạy ra kể những gì đã thấy.', { u: 3, my: -6, lg: 3 }, 'Câu chuyện chỉ được kể trong nhà. Hơn một năm rưỡi sau, báo chí Mỹ mới đưa tin.'],
      ['Im lặng', 'Chuyện quá sức tin, lại sợ liên luỵ.', { u: -2 }, 'Hai mươi năm sau mới dám kể cho con.'],
    ] },
  ],
  // Ấp Bắc (Mỹ Tho) với một nhà ở Sài Gòn (người Sài Gòn, người Bắc di cư): tin qua báo, qua người chạy loạn (thẻ tuỳ
  // chọn: chương 5 của Nam Bộ đã nhiều thẻ bắt buộc hơn hẳn miền Bắc). Cố vấn Mỹ gọi đó là thất bại, chính quyền Sài Gòn
  // gọi là thắng lợi.
  ab63: [
    { homes: ['sg', 'hn', 'nd', 'na'], regions: ['NE'], scope: '', choices: [
      ['Đón họ hàng từ Mỹ Tho lên', 'Người trong họ ở vùng trận đánh lên Sài Gòn ở nhờ.', { g: -4, u: 3, lg: 4 }, 'Nhà có thêm mấy miệng ăn. Tiếng trực thăng ở quê họ, họ kể mãi không hết.'],
      ['Đọc tin trên báo', 'Báo Sài Gòn và báo chí Mỹ kể trận đánh mỗi bên một kiểu.', {}, 'Cố vấn Mỹ gọi đó là thất bại, báo trong nước gọi là thắng lợi; ở nhà, người lớn bàn tán rồi thôi.'],
    ] },
  ],
  qt72: [
    { homes: ['hue', 'qn'], regions: ['T2'], choices: [
      ['Đón người chạy từ Quảng Trị vào', 'Mở nhà cho những gia đình chạy trên Quốc lộ 1.', { g: -6, u: 5, lg: 5 }, 'Nhà có thêm hai gia đình ở nhờ suốt mùa hè. Họ kể về đoạn đường mà báo chí gọi là "Đại lộ Kinh hoàng".'],
      ['Gửi người già, trẻ nhỏ đi lánh', 'Đưa người già, trẻ nhỏ vào Đà Nẵng, xa tiếng pháo.', { g: -6, b: -6, d: -1 }, 'Ba tháng ở nhờ người quen. Tháng Chín, Cổ thành được tái chiếm; cả nhà lại đoàn tụ.'],
    ] },
  ],
  // Linebacker II (18 – 29.12.1972) với một nhà miền Bắc không ở Hà Nội: nhà Nam Định (thành phố đã bị ném bom nhiều lần
  // năm 1972) không "sơ tán khỏi Hà Nội"; nhà miền Nam tập kết ra Bắc không có quê ngoài này để về.
  lb72: [
    { homes: ['nd'], regions: ['B'], choices: [
      ['Sơ tán khỏi thành phố Nam Định', 'Đưa người già, trẻ nhỏ về các làng ngoại thành tránh bom.', { g: -6, b: -4 }, 'Năm ấy thành phố đã nhiều lần bị ném bom. Những đêm cuối năm, cả xóm sơ tán đứng nhìn về phía Hà Nội, trời đỏ rực.'],
      ['Ở lại trực chiến', 'Người của họ trong tự vệ nhà máy.', { d: -1, vm: 4 }, 'Cả mùa đông canh trận địa bên bờ sông Đào. Tin Hà Nội bắn rơi B-52 về qua loa phóng thanh.'],
    ] },
    { from: ['T2', 'NE', 'NW'], regions: ['B'], choices: [
      ['Sơ tán về nông thôn', 'Theo cơ quan, nhà trường về nơi sơ tán; quê thật ở tận miền Nam.', { g: -6, b: -4 }, 'Mười hai ngày đêm B-52 rải bom Hà Nội, Hải Phòng. Ở nơi sơ tán, người tập kết ngồi nghe đài, nhẩm tính bao giờ hiệp định ký xong để về Nam.'],
      ['Ở lại trực chiến', 'Người của họ trong tự vệ khu tập thể.', { d: -1, vm: 4 }, 'Mười hai ngày đêm trên trận địa tự vệ giữa tiếng bom. Hết đợt ném bom, người ấy về nhà, ít nói hẳn đi.'],
    ] },
  ],
  // Chiến tranh biên giới phía Bắc (17.2 – 16.3.1979) nhìn từ một nhà ở miền Trung, miền Nam (thẻ chỉ mở khi có biến cố
  // riêng gắn vào, như rà soát họ Lý): không ai ở đây "lên Lạng Sơn" hay "sơ tán về xuôi". Ngày 5.3.1979 có lệnh tổng động
  // viên, cùng ngày Trung Quốc tuyên bố rút quân; thanh niên trong Nam nhập ngũ, nhiều người sang mặt trận Campuchia.
  bb79: [
    // một người con đã sang mặt trận Campuchia từ tháng 1 (thẻ cp79): lần này khai tên người em
    { regions: ['T2', 'NE', 'NW'], after: ['cp79=0'], choices: [
      ['Khai tên con theo lệnh tổng động viên', 'Lệnh tổng động viên ngày 5.3.1979; một người con đã ở mặt trận Campuchia, nay phường, xã lập danh sách cả những người em trong tuổi lính.', { u: 4, nn: 10 }, 'Tên người em vào danh sách chờ gọi. Cùng ngày ấy, Trung Quốc tuyên bố rút quân; giấy gọi chưa về, còn thư người anh từ Campuchia thì thưa dần.'],
      ['Nghe tin qua đài', 'Chiến sự ở tận biên giới phía Bắc; trong này giá gạo lên, phường rà soát người gốc Hoa.', { g: -3 }, 'Đầu tháng Ba, Trung Quốc tuyên bố rút quân. Ở phố, mấy nhà người Hoa quen đã bán nhà, lặng lẽ ra đi.'],
    ] },
    { regions: ['T2', 'NE', 'NW'], choices: [
      // không ai rời nhà: biến cố họ Lý ngay sau có lựa chọn "cả nhà đi" (nỗi lo bị gọi sang Campuchia cũng là một lý do
      // nhiều nhà ra đi)
      ['Khai tên con theo lệnh tổng động viên', 'Lệnh tổng động viên ngày 5.3.1979; phường, xã lập danh sách thanh niên trong tuổi lính.', { u: 4, nn: 10 }, 'Tên người con vào danh sách chờ gọi. Cùng ngày ấy, Trung Quốc tuyên bố rút quân; giấy gọi chưa về, nhưng nhà nào có con trai lớn cũng thấp thỏm.'],
      ['Nghe tin qua đài', 'Chiến sự ở tận biên giới phía Bắc; trong này giá gạo lên, phường rà soát người gốc Hoa.', { g: -3 }, 'Đầu tháng Ba, Trung Quốc tuyên bố rút quân. Ở phố, mấy nhà người Hoa quen đã bán nhà, lặng lẽ ra đi.'],
    ] },
  ],
  bmt75: [
    { homes: ['hue', 'qn'], regions: ['T2'], choices: [
      ['Chạy vào Đà Nẵng', 'Tin Buôn Ma Thuột thất thủ; cả nhà theo dòng người trên Quốc lộ 1.', { g: -10, b: -8, d: -2 }, 'Đèo Hải Vân kẹt cứng người và xe. Tới Đà Nẵng ít hôm thì thành phố cũng đổi chủ; cả nhà lần về làng.'],
      ['Ở lại giữ nhà', 'Không chạy; chờ xem.', { g: -3, vm: 3, qg: -3 }, 'Cuối tháng Ba, Quân đội Nhân dân Việt Nam vào thành phố. Nhà còn nguyên, chỉ thiếu tin những người đã chạy.'],
    ] },
  ],
};

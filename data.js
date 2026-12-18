/* ---------- 1. CHUYÊN ĐỀ KIẾN THỨC ----------
   Mỗi chuyên đề: { id, name, lessons: [ { title, summary, keyPoints[], practicalNote } ] } */
const LEARNING_MODULES = [
  {
    id: 'regulation', name: 'Quy định & Cơ chế giao dịch',
    lessons: [
      { title: 'Chu kỳ thanh toán T+2',
        summary: 'Cổ phiếu mua hôm nay (T) về tài khoản vào chiều ngày T+2 và có thể bán từ phiên chiều T+2.',
        keyPoints: ['Tiền bán chứng khoán về tài khoản ngày T+2', 'Có thể bán chứng khoán chờ về trong phiên chiều T+2', 'Ngày nghỉ lễ, cuối tuần không tính là ngày giao dịch'],
        practicalNote: 'Nhiều CTCK cho ứng trước tiền bán (có tính phí) — kiểm tra biểu phí trước khi dùng.' },
      { title: 'Biên độ dao động giá',
        summary: 'Giới hạn tăng/giảm giá trong ngày so với giá tham chiếu, khác nhau theo từng sàn.',
        keyPoints: ['HOSE: ±7%', 'UPCoM: ±15%', 'Ngày giao dịch đầu tiên biên độ rộng hơn (HOSE ±20%)'],
        practicalNote: 'Giá trần màu tím, sàn màu xanh lam trên bảng giá. Trần “trắng bên bán” là tín hiệu cầu rất mạnh.' },
      { title: 'Các loại lệnh giao dịch cơ bản (LO, ATO, ATC, MP, PLO)',
        summary: 'Hiểu đúng chức năng từng loại lệnh giúp bạn chủ động kiểm soát mức giá khớp thay vì vô tình mua đuổi hoặc bán hớ.',
        keyPoints: [
          'Lệnh LO (Giới hạn): Đặt mua/bán tại một mức giá cụ thể hoặc tốt hơn; dùng được trong cả phiên khớp lệnh định kỳ và liên tục.',
          'Lệnh ATO / ATC: Lệnh đặt tại giá mở cửa (ATO) và giá đóng cửa (ATC), được ưu tiên khớp trước lệnh LO để xác định giá của phiên đó.',
          'Lệnh thị trường (MP trên HOSE; MTL, MAK, MOK trên HNX): Khớp ngay tại mức giá tốt nhất hiện có trên sổ lệnh — ưu tiên khớp nhanh hơn là chọn giá.',
          'Lệnh PLO (Khớp lệnh sau giờ trên HNX): Mua hoặc bán ở đúng mức giá đóng cửa sau khi kết thúc phiên ATC.',
          'Đơn vị giao dịch lô chẵn: 100 cổ phiếu.'
        ],
        practicalNote: 'Với người mới hoặc cổ phiếu thanh khoản thấp, nên ưu tiên dùng lệnh LO để tránh trượt giá. Quy định chi tiết về loại lệnh và khung giờ có thể khác nhau giữa các sàn (HOSE, HNX, UPCoM) và thay đổi khi cập nhật hệ thống giao dịch mới.'},
      { title: 'Cổ tức, ngày GDKHQ và cách điều chỉnh giá tham chiếu',
        summary: 'Giá cổ phiếu tự động giảm vào ngày giao dịch không hưởng quyền (GDKHQ) không phải vì cổ phiếu “tự nhiên rớt giá”, mà là phép điều chỉnh kỹ thuật.',
        keyPoints: [
          'Ngày GDKHQ là ngày mà người mua cổ phiếu sẽ KHÔNG còn được hưởng quyền nhận cổ tức tiền mặt, cổ phiếu thưởng hoặc quyền mua phát hành thêm của đợt đó.',
          'Công thức điều chỉnh tham chiếu cơ bản: Giá điều chỉnh = (Giá đóng cửa phiên trước − Cổ tức tiền mặt + Giá mua ưu đãi × Tỷ lệ quyền mua) / (1 + Tỷ lệ cổ phiếu chia thêm + Tỷ lệ quyền mua).',
          'Về lý thuyết, tổng giá trị tài sản của cổ đông ngay tại thời điểm điều chỉnh không đổi: phần giá cổ phiếu giảm đi được bù lại bằng lượng tiền hoặc cổ phiếu sắp về tài khoản.',
          'Cổ tức bằng tiền thường mất một khoảng thời gian để chi trả vào tài khoản, còn cổ phiếu thưởng/quyền mua thường cần chờ vài tuần đến vài tháng mới được niêm yết để giao dịch.'
        ],
        practicalNote: 'Đừng vội mua cổ phiếu chỉ vì nghe tin “sắp chia cổ tức cao” nếu chưa kiểm tra giá đã tăng nóng trước đó hay chưa. Nếu chỉ giữ ngắn hạn, việc nhận cổ tức còn làm phát sinh thuế thu nhập cá nhân (theo quy định thuế hiện hành) và tạm chôn vốn chờ cổ phiếu về.'},
      { title: 'Giao dịch ký quỹ (Margin), Call Margin và Force Sell',
        summary: 'Margin là con dao hai lưỡi: khuếch đại lợi nhuận khi giá tăng nhưng cũng làm tài khoản bốc hơi nhanh gấp đôi khi thị trường giảm.',
        keyPoints: [
          'Margin (giao dịch ký quỹ) là việc vay tiền từ công ty chứng khoán để mua cổ phiếu, dùng chính cổ phiếu và tiền trong tài khoản làm tài sản đảm bảo.',
          'Tỷ lệ an toàn (RTT) = Tài sản ròng / Tổng giá trị chứng khoán (công thức tính cụ thể có thể khác nhẹ giữa các CTCK). Khi giá cổ phiếu giảm, RTT tụt theo.',
          'Call Margin (Gọi ký quỹ): Thông báo yêu cầu nộp thêm tiền hoặc bán bớt cổ phiếu khi RTT giảm xuống dưới ngưỡng cảnh báo (nhiều CTCK thường đặt quanh 30%–35%).',
          'Force Sell (Bán giải chấp): Nếu không xử lý kịp và RTT tụt xuống dưới ngưỡng bắt buộc (thường quanh 25%–30% tùy CTCK), hệ thống sẽ tự động bán cổ phiếu để thu hồi nợ vay.'
        ],
        practicalNote: 'Lãi suất vay margin thường khá cao (khoảng 10%–14%/năm tùy chính sách từng CTCK và chương trình ưu đãi). Người mới nên giao dịch bằng tiền mặt trước ít nhất vài tháng cho tới khi nắm vững kỷ luật cắt lỗ.'}
    ]
  },
  {
    id: 'financial', name: 'Đọc hiểu Báo cáo tài chính',
    lessons: [
      { title: 'Ba báo cáo cốt lõi',
        summary: 'Bảng cân đối kế toán, Kết quả kinh doanh và Lưu chuyển tiền tệ cho cái nhìn tổng thể về doanh nghiệp.',
        keyPoints: ['CĐKT: tài sản = nợ phải trả + vốn chủ sở hữu tại một thời điểm', 'KQKD: doanh thu, chi phí, lợi nhuận trong một kỳ', 'LCTT: dòng tiền thật từ kinh doanh, đầu tư, tài chính'],
        practicalNote: 'Ưu tiên đọc BCTC đã kiểm toán/soát xét; chú ý ý kiến ngoại trừ của kiểm toán viên.' },
      { title: 'Mối liên kết giữa 3 báo cáo tài chính',
        summary: 'Không nên đọc riêng lẻ từng bảng số liệu — cả 3 báo cáo thực chất đang kể cùng một câu chuyện về sức khỏe doanh nghiệp dưới 3 góc độ.',
        keyPoints: [
          'Bảng cân đối kế toán (tại một thời điểm): Cho biết doanh nghiệp đang có gì (Tài sản) và lấy tiền từ đâu để mua (Nợ phải trả + Vốn chủ sở hữu). Luôn thỏa mãn: Tài sản = Nợ + Vốn chủ.',
          'Báo cáo kết quả kinh doanh (trong một kỳ): Cho biết doanh nghiệp bán được bao nhiêu (Doanh thu), tốn bao nhiêu chi phí và lãi/lỗ ròng (LNST) bao nhiêu.',
          'Báo cáo lưu chuyển tiền tệ (trong một kỳ): Cho biết tiền mặt thực sự vào/ra két qua 3 luồng: Kinh doanh (CFO), Đầu tư (CFI) và Tài chính (CFF).',
          'Sợi dây nối: Lợi nhuận sau thuế từ KQKD chảy sang làm tăng Vốn chủ sở hữu trên Bảng cân đối (sau khi trừ cổ tức) và là điểm xuất phát của Dòng tiền kinh doanh (CFO); tiền cuối kỳ trên LCTT phải khớp với khoản Tiền & tương đương tiền trên Bảng cân đối.'],
        practicalNote: 'Một doanh nghiệp làm ăn bền vững thường có CFO dương ổn định, tương xứng hoặc cao hơn LNST qua nhiều năm; đồng thời dùng dòng tiền kinh doanh đó để tự tài trợ mở rộng (CFI âm) hoặc trả bớt nợ, chia cổ tức.'},
      { title: 'Chất lượng lợi nhuận và dấu hiệu “lãi trên giấy”',
        summary: 'Doanh nghiệp báo lãi kỷ lục chưa chắc đã khỏe nếu lợi nhuận không thu được về bằng tiền mặt thật.',
        keyPoints: [
          'Khoản phải thu tăng nhanh hơn doanh thu: Doanh nghiệp có thể đang nới lỏng bán chịu để đẩy doanh số, kéo theo rủi ro nợ khó đòi.',
          'Hàng tồn kho phình to bất thường: Sản phẩm có thể đang bán chậm, lỗi thời hoặc đối mặt nguy cơ phải trích lập dự phòng giảm giá.',
          'Lợi nhuận đột biến từ hoạt động ngoài cốt lõi: Ví dụ bán tài sản, thanh lý công ty con hoặc đánh giá lại khoản đầu tư — thường không lặp lại ở các năm sau.',
          'Dòng tiền kinh doanh (CFO) âm nhiều kỳ liên tiếp dù KQKD vẫn báo lãi dương: Đây là tín hiệu cần kiểm tra kỹ vốn lưu động và thuyết minh.'],
        practicalNote: 'Những dấu hiệu trên chưa khẳng định doanh nghiệp gian lận (đặc biệt với ngành bất động sản hay xây dựng mang tính chu kỳ dự án), nhưng luôn là lời nhắc bạn phải soi thêm thuyết minh trước khi xuống tiền.'},
      { title: 'Cách đọc Ý kiến kiểm toán và Thuyết minh BCTC',
        summary: 'Trước khi xem các con số đẹp, hãy lật thẳng đến trang Ý kiến kiểm toán để biết bộ số liệu đó đáng tin đến đâu.',
        keyPoints: [
          'Chấp nhận toàn phần: Mức độ tin cậy cao nhất — kiểm toán xác nhận BCTC phản ánh trung thực, hợp lý trên các khía cạnh trọng yếu.',
          'Chấp nhận ngoại trừ: Phần lớn BCTC ổn nhưng có một vài khoản mục cụ thể kiểm toán không đồng ý hoặc thiếu bằng chứng (thường đi kèm đoạn giải thích rủi ro).',
          'Ý kiến trái ngược / Từ chối đưa ra ý kiến: Mức cảnh báo nghiêm trọng — số liệu có sai lệch trọng yếu hoặc thiếu thông tin cơ sở để kết luận.',
          '3 phần nên đọc trong Thuyết minh: Cơ cấu tiền gửi & vay nợ (lãi suất bao nhiêu), Chi tiết các khoản phải thu/tồn kho lớn, và Giao dịch với bên liên quan.'
        ],
        practicalNote: 'Với BCTC quý (chưa kiểm toán) và bán niên (soát xét), hãy đặc biệt để ý các dòng “Vấn đề cần nhấn mạnh” — đây là nơi kiểm toán viên thường kín đáo nhắc tới khả năng hoạt động liên tục hoặc kiện tụng tiềm ẩn.'}
    ]
  },
  {
    id: 'macro', name: 'Vĩ mô & Tiền tệ',
    lessons: [
      { title: 'Lãi suất và thị trường chứng khoán',
        summary: 'Lãi suất là “giá của tiền”, ảnh hưởng trực tiếp tới định giá và dòng tiền vào cổ phiếu.',
        keyPoints: ['Lãi suất giảm → chi phí vốn giảm, P/E mục tiêu cao hơn', 'Lãi suất tăng → tiền chảy về tiết kiệm, trái phiếu', 'Theo dõi lãi suất liên ngân hàng qua đêm'],
        practicalNote: 'Các đợt NHNN hạ lãi suất điều hành thường hỗ trợ nhóm ngân hàng, chứng khoán, BĐS.' },
      { title: 'Lạm phát và CPI',
        summary: 'CPI đo mức thay đổi giá tiêu dùng; lạm phát cao buộc NHNN thắt chặt tiền tệ.',
        keyPoints: ['Tổng cục Thống kê công bố CPI hàng tháng', 'Quốc hội đặt mục tiêu lạm phát hàng năm', 'Lạm phát cao làm giảm giá trị thực của lợi nhuận'],
        practicalNote: 'Giá xăng dầu và thực phẩm chiếm tỷ trọng lớn trong rổ CPI Việt Nam.' },
      { title: 'Chính sách tiền tệ và chính sách tài khóa tác động tới chứng khoán',
        summary: 'Hai “bàn tay điều tiết” lớn nhất quyết định lượng tiền chảy vào nền kinh tế và mặt bằng định giá của cả thị trường cổ phiếu.',
        keyPoints: [
          'Chính sách tiền tệ (Ngân hàng Nhà nước điều hành): Dùng lãi suất điều hành, nghiệp vụ thị trường mở (OMO), tỷ lệ dự trữ bắt buộc và tỷ giá để bơm hoặc hút tiền.',
          'Khi lãi suất giảm (tiền tệ nới lỏng): Chi phí vay của doanh nghiệp rẻ hơn, lãi gửi tiết kiệm kém hấp dẫn hơn → dòng tiền thường có xu hướng tìm sang cổ phiếu và mặt bằng định giá P/E được nới rộng.',
          'Khi lãi suất tăng (tiền tệ thắt chặt): Chi phí vốn tăng, áp lực lên các doanh nghiệp vay nợ cao (BĐS, xây dựng) và thị trường dễ điều chỉnh.',
          'Chính sách tài khóa (Chính phủ điều hành): Gồm chi tiêu công (đầu tư hạ tầng, sân bay, cao tốc) và thuế/phí (giảm VAT, gia hạn thuế) — tác động trực tiếp đến doanh thu nhóm xây lắp, vật liệu xây dựng và tiêu dùng.'
        ],
        practicalNote: 'Thị trường chứng khoán thường phản ứng trước kỳ vọng (chiết khấu trước khi chính sách thật sự ngấm vào nền kinh tế). Đừng chờ tới khi mọi tin tức xấu qua hết hoặc tin tốt ngập tràn mặt báo mới hành động.'},
      { title: 'Chu kỳ kinh tế 4 pha và sự luân chuyển nhóm ngành',
        summary: 'Dòng tiền lớn thường không đứng yên ở một ngành mà luân chuyển theo từng giai đoạn phục hồi, mở rộng và suy giảm của nền kinh tế.',
        keyPoints: [
          'Pha Phục hồi (đáy lãi suất, niềm tin bắt đầu cải thiện): Nhóm nhạy lãi suất và tài chính như Chứng khoán, Ngân hàng, Bất động sản thường phản ứng sớm nhất.',
          'Pha Mở rộng / Tăng trưởng nóng (sản xuất và tiêu dùng tăng tốc): Công nghệ, Bán lẻ, Công nghiệp, Vận tải và Hàng hóa cơ bản (Thép, Hóa chất) thường hưởng lợi.',
          'Pha Chậm lại (lạm phát tăng, lãi suất bắt đầu nhích lên): Dòng tiền có xu hướng thận trọng hơn, ưu tiên nhóm doanh nghiệp ít nợ, định giá hợp lý hoặc Năng lượng.',
          'Pha Suy thoái (tiêu dùng thắt chặt, lợi nhuận suy giảm): Nhóm phòng thủ như Điện, Nước, Y tế, Hàng tiêu dùng thiết yếu thường giữ giá tốt hơn mặt bằng chung.'
        ],
        practicalNote: 'Quy luật luân chuyển trên chỉ mang tính tham khảo chung vì mỗi chu kỳ thực tế đều chịu thêm tác động từ biến cố địa chính trị, tỷ giá và chính sách riêng của Việt Nam.'}
    ]
  },
  {
    id: 'technical', name: 'Phân tích Kỹ thuật cơ bản',
    lessons: [
      { title: 'Hỗ trợ và kháng cự',
        summary: 'Vùng giá mà lực mua (hỗ trợ) hoặc lực bán (kháng cự) thường xuất hiện mạnh.',
        keyPoints: ['Hỗ trợ bị phá vỡ có thể trở thành kháng cự', 'Vùng giá càng được kiểm định nhiều lần càng đáng tin', 'Kết hợp khối lượng để xác nhận phá vỡ'],
        practicalNote: 'Vì T+2, mua tại hỗ trợ cần chấp nhận rủi ro giá giảm trước khi hàng về.' },
      { title: 'Khối lượng và đường MA',
        summary: 'Khối lượng xác nhận xu hướng; đường trung bình động (MA) làm mượt biến động giá.',
        keyPoints: ['Giá tăng kèm khối lượng tăng: xu hướng khỏe', 'MA20 cho xu hướng ngắn hạn, MA200 cho dài hạn', 'Giá cắt lên MA kèm khối lượng là tín hiệu tích cực'],
        practicalNote: 'Cổ phiếu thanh khoản thấp dễ bị “làm giá”, tín hiệu kỹ thuật kém tin cậy.' },
      {
        title: 'Xu hướng, Hỗ trợ – Kháng cự và vai trò của Khối lượng (Volume)',
        summary: 'Trước khi học các chỉ báo phức tạp, hãy nắm vững 3 nền tảng đơn giản nhất của biểu đồ giá: xu hướng đi đâu, cản nằm ở đâu và dòng tiền có xác nhận không.',
        keyPoints: [
          'Cấu trúc xu hướng: Xu hướng tăng tạo đỉnh sau cao hơn đỉnh trước và đáy sau cao hơn đáy trước; xu hướng giảm ngược lại; đi ngang (sideway) khi giá dao động trong biên độ hẹp.',
          'Hỗ trợ là vùng giá lực mua đủ mạnh để kìm hãm đà giảm; Kháng cự là vùng giá lực bán xuất hiện mạnh khiến giá khó vượt qua. Khi kháng cự bị phá vỡ dứt khoát, nó có thể chuyển vai trò thành hỗ trợ mới.',
          'Khối lượng (Volume) phản ánh độ thuyết phục: Giá tăng kèm khối lượng tăng là tín hiệu tích cực; giá vượt kháng cự nhưng khối lượng quá thấp dễ là bẫy phá vỡ giả (false breakout).',
          'Đường xu hướng (Trendline) nối tối thiểu 2–3 đáy tăng dần hoặc đỉnh giảm dần để quan sát độ dốc và điểm suy yếu của xu hướng.'
        ],
        practicalNote: 'Hỗ trợ và kháng cự là một “vùng giá” chứ không phải một con số chính xác từng đồng. Nên ưu tiên mua gần vùng hỗ trợ hơn là mua đuổi ngay sát vùng kháng cự cứng.'
      },
      { title: 'Nhập môn 3 chỉ báo phổ biến: MA/EMA, RSI và MACD',
        summary: 'Chỉ báo kỹ thuật giúp lượng hóa xu hướng và động lượng giá, nhưng luôn cần nhớ chúng đều được tính từ dữ liệu giá trong quá khứ (có độ trễ).',
        keyPoints: [
          'MA / EMA (Đường trung bình động): Làm mượt nhiễu giá để nhìn rõ xu hướng. Phổ biến là MA20 (ngắn hạn), MA50 (trung hạn) và MA200 (dài hạn). EMA phản ứng nhanh với giá mới hơn so với MA thường.',
          'Giao cắt MA: Đường ngắn cắt lên đường dài (ví dụ MA50 cắt lên MA200 — Golden Cross) báo hiệu động lượng cải thiện; cắt xuống (Death Cross) cảnh báo xu hướng suy yếu.',
          'RSI (Chỉ số sức mạnh tương đối, thang 0–100): Thường xem vùng > 70 là quá mua và < 30 là quá bán. Đáng chú ý hơn là “phân kỳ” (giá tạo đỉnh mới cao hơn nhưng RSI tạo đỉnh sau thấp hơn).',
          'MACD: Đo chênh lệch giữa 2 đường EMA (thường là 12 và 26) kèm đường tín hiệu (EMA 9). Dùng để theo dõi gia tốc tăng/giảm của xu hướng thông qua các cột Histogram.'
        ],
        practicalNote: 'Tránh nhầm lẫn rằng “RSI > 70 là phải bán ngay” — trong sóng tăng mạnh, RSI có thể neo trên 70 rất lâu. Ngoài ra, MA và MACD dễ phát sinh tín hiệu nhiễu khi thị trường đi ngang biên độ hẹp.'}
    ]
  }
];

/* ---------- 2. TỪ ĐIỂN 4 TRỤ CỘT ----------
   Mỗi mục: { pillar, term, english, definition, marketImpact } */
const GLOSSARY_PILLARS = ['Tiền tệ & NHNN', 'Tỷ giá & Vốn ngoại', 'Trái phiếu & Lợi suất', 'Giao dịch & Định giá'];

const GLOSSARY_TERMS = [
  // --- Tiền tệ & NHNN ---
  { pillar: 'Tiền tệ & NHNN', term: 'Lãi suất điều hành', english: 'Policy rate', definition: 'Các mức lãi suất NHNN công bố (tái cấp vốn, tái chiết khấu) để định hướng thị trường.', marketImpact: 'Hạ lãi suất thường hỗ trợ cổ phiếu; tăng lãi suất gây áp lực định giá.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Nghiệp vụ thị trường mở (OMO)', english: 'Open Market Operations', definition: 'NHNN mua/bán giấy tờ có giá để bơm hoặc hút thanh khoản hệ thống ngân hàng.', marketImpact: 'Bơm ròng hỗ trợ thanh khoản; hút ròng (tín phiếu) khiến thị trường thận trọng.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Tăng trưởng tín dụng', english: 'Credit growth', definition: 'Mức tăng dư nợ cho vay của hệ thống, NHNN phân bổ “room” cho từng ngân hàng.', marketImpact: 'Room tín dụng rộng là động lực lợi nhuận cho cổ phiếu ngân hàng.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Dự trữ bắt buộc', english: 'Reserve requirement', definition: 'Tỷ lệ tiền gửi ngân hàng phải gửi tại NHNN, không được cho vay.', marketImpact: 'Giảm tỷ lệ này giải phóng vốn, tốt cho thanh khoản.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Lãi suất liên ngân hàng', english: 'Interbank rate', definition: 'Lãi suất các ngân hàng vay mượn lẫn nhau, phản ánh thanh khoản hệ thống.', marketImpact: 'Lãi suất qua đêm tăng vọt là dấu hiệu căng thẳng thanh khoản.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Cung tiền M2', english: 'M2 Money Supply', definition: 'Tổng lượng tiền lưu thông gồm tiền mặt ngoài hệ thống ngân hàng, tiền gửi không kỳ hạn và các khoản tiền gửi có kỳ hạn ngắn/trung/dài hạn tại tổ chức tín dụng.', marketImpact: 'M2 tăng trưởng ổn định hỗ trợ thanh khoản tài sản tài chính; tăng quá nóng có thể kéo theo áp lực lạm phát.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Tín phiếu NHNN', english: 'SBV Bills', definition: 'Công cụ nợ ngắn hạn do Ngân hàng Nhà nước phát hành cho các ngân hàng thương mại nhằm tạm hút bớt thanh khoản dư thừa khỏi hệ thống.', marketImpact: 'Các đợt phát hành tín phiếu quy mô lớn thường khiến nhà đầu tư thận trọng ngắn hạn do lo ngại giảm dòng tiền.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Lãi suất tái cấp vốn', english: 'Refinancing Rate', definition: 'Mức lãi suất NHNN áp dụng khi cho các ngân hàng thương mại vay ngắn hạn trên cơ sở cầm cố giấy tờ có giá đủ điều kiện.', marketImpact: 'Là tín hiệu định hướng trực tiếp của chính sách tiền tệ; hạ lãi suất thường hỗ trợ tâm lý thị trường.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Lãi suất tái chiết khấu', english: 'Discount Rate', definition: 'Mức lãi suất NHNN áp dụng khi mua lại trước hạn các giấy tờ có giá do ngân hàng thương mại chuyển nhượng (thường thấp hơn lãi suất tái cấp vốn).', marketImpact: 'Giúp kéo giảm chi phí vốn nền của hệ thống ngân hàng khi NHNN muốn nới lỏng thanh khoản.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Chỉ số giá tiêu dùng (CPI)', english: 'Consumer Price Index', definition: 'Thước đo mức thay đổi giá trung bình của một rổ hàng hóa và dịch vụ tiêu dùng thiết yếu theo thời gian, dùng để phản ánh lạm phát.', marketImpact: 'CPI tăng cao hơn kỳ vọng làm giảm dư địa hạ lãi suất, dễ gây áp lực lên định giá cổ phiếu.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Lạm phát lõi', english: 'Core Inflation', definition: 'Lạm phát sau khi loại trừ nhóm hàng dễ biến động ngắn hạn như lương thực, thực phẩm tươi sống, năng lượng và các mặt hàng do Nhà nước quản lý giá.', marketImpact: 'Phản ánh áp lực giá bền vững hơn; thường được ngân hàng trung ương theo dõi kỹ khi quyết định lãi suất.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Tỷ lệ LDR', english: 'Loan-to-Deposit Ratio', definition: 'Tỷ lệ giữa tổng dư nợ cho vay khách hàng và tổng nguồn vốn huy động của ngân hàng (hoặc tính theo quy định riêng của NHNN).', marketImpact: 'LDR tiệm cận trần buộc ngân hàng phải đẩy mạnh huy động tiền gửi, dễ làm tăng chi phí vốn và thu hẹp NIM.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Tỷ lệ CASA', english: 'Current Account Savings Account', definition: 'Tỷ trọng tiền gửi không kỳ hạn trên tổng tiền gửi khách hàng tại ngân hàng — nguồn vốn huy động có chi phí thấp nhất.', marketImpact: 'Ngân hàng giữ được CASA cao thường có lợi thế chi phí vốn rẻ, giúp bảo vệ biên lãi ròng (NIM).' },
  { pillar: 'Tiền tệ & NHNN', term: 'Chính sách tiền tệ nới lỏng', english: 'Expansionary / Dovish Policy', definition: 'Định hướng điều hành ưu tiên hỗ trợ tăng trưởng bằng cách hạ lãi suất, bơm thanh khoản hoặc mở rộng hạn mức tín dụng.', marketImpact: 'Thường tạo môi trường thuận lợi cho nhóm cổ phiếu nhạy lãi suất như chứng khoán, ngân hàng và bất động sản.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Chính sách tiền tệ thắt chặt', english: 'Contractionary / Hawkish Policy', definition: 'Định hướng điều hành ưu tiên kiềm chế lạm phát và tỷ giá bằng cách nâng lãi suất hoặc hút bớt thanh khoản khỏi hệ thống.', marketImpact: 'Dòng tiền có xu hướng thận trọng hơn, làm tăng chi phí vay và gây áp lực thu hẹp hệ số P/E.' },
  // --- Tỷ giá & Vốn ngoại ---
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Tỷ giá trung tâm', english: 'Central exchange rate', definition: 'Tỷ giá USD/VND NHNN công bố hàng ngày, làm gốc cho biên độ giao dịch.', marketImpact: 'Tỷ giá tăng mạnh khiến khối ngoại bán ròng và NHNN có thể thắt chặt.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Chỉ số DXY', english: 'US Dollar Index', definition: 'Đo sức mạnh USD so với rổ 6 đồng tiền chính.', marketImpact: 'DXY tăng tạo áp lực mất giá lên VND.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Room ngoại', english: 'Foreign ownership limit', definition: 'Tỷ lệ sở hữu tối đa nhà đầu tư nước ngoài được nắm tại một doanh nghiệp.', marketImpact: 'Cổ phiếu hết room thường giao dịch thỏa thuận với giá chênh.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Vốn FDI', english: 'Foreign Direct Investment', definition: 'Vốn nước ngoài đầu tư trực tiếp vào sản xuất, kinh doanh dài hạn.', marketImpact: 'Giải ngân FDI tốt hỗ trợ tỷ giá và cổ phiếu KCN.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Nâng hạng thị trường', english: 'Market upgrade', definition: 'Việc FTSE/MSCI xếp Việt Nam từ cận biên lên mới nổi.', marketImpact: 'Thu hút dòng vốn từ các quỹ thụ động theo chỉ số mới nổi.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Vốn FII', english: 'Foreign Portfolio Investment', definition: 'Dòng vốn đầu tư gián tiếp của nhà đầu tư nước ngoài vào cổ phiếu, trái phiếu và các sản phẩm tài chính niêm yết.', marketImpact: 'Khác với FDI, vốn FII luân chuyển nhanh nên dễ khuếch đại biến động ngắn hạn của chỉ số khi tỷ giá thay đổi.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Mua / Bán ròng khối ngoại', english: 'Foreign Net Buying / Selling', definition: 'Chênh lệch giữa tổng giá trị mua vào và tổng giá trị bán ra của nhà đầu tư nước ngoài trong một phiên hoặc một giai đoạn.', marketImpact: 'Chuỗi bán ròng kéo dài thường tạo áp lực cung ngắn hạn và tâm lý thận trọng ở nhóm cổ phiếu vốn hóa lớn.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Dự trữ ngoại hối', english: 'Foreign Exchange Reserves', definition: 'Tổng lượng ngoại tệ mạnh, vàng và tài sản dự trữ quốc tế do ngân hàng trung ương nắm giữ để ổn định tỷ giá và thanh toán quốc tế.', marketImpact: 'Dự trữ ngoại hối dày giúp NHNN có thêm dư địa can thiệp khi tỷ giá USD/VND tăng nóng.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Cán cân thương mại', english: 'Trade Balance', definition: 'Chênh lệch giữa kim ngạch xuất khẩu và kim ngạch nhập khẩu hàng hóa trong một kỳ (dương là xuất siêu, âm là nhập siêu).', marketImpact: 'Xuất siêu duy trì ổn định giúp bổ sung nguồn cung ngoại tệ, hỗ trợ tỷ giá và doanh nghiệp xuất khẩu.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Chênh lệch lãi suất USD–VND', english: 'USD–VND Interest Rate Differential', definition: 'Khoảng chênh giữa lãi suất đồng VND và lãi suất đồng USD trên thị trường liên ngân hàng hoặc lợi suất trái phiếu chính phủ.', marketImpact: 'Khi lãi suất VND thấp hơn USD đáng kể, áp lực giữ ngoại tệ tăng lên và dễ đẩy tỷ giá USD/VND đi lên.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Mất giá / Phá giá tiền tệ', english: 'Currency Depreciation / Devaluation', definition: 'Sự suy giảm giá trị của đồng nội tệ so với ngoại tệ (như VND so với USD) theo cung cầu thị trường hoặc điều chỉnh chính sách.', marketImpact: 'Thường có lợi cho doanh nghiệp xuất khẩu thu ngoại tệ nhưng bất lợi cho bên nhập khẩu nguyên liệu hoặc vay nợ USD.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Lãi suất Fed', english: 'Federal Funds Rate', definition: 'Lãi suất điều hành mục tiêu của Cục Dự trữ Liên bang Mỹ (Fed), đóng vai trò tham chiếu chi phí vốn cho tài chính toàn cầu.', marketImpact: 'Fed giữ lãi suất cao thường củng cố đồng USD và gây áp lực rút vốn ròng khỏi các thị trường cận biên, mới nổi.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Quỹ ETF', english: 'Exchange-Traded Fund', definition: 'Quỹ hoán đổi danh mục giao dịch trên sàn như cổ phiếu, thường mô phỏng theo một rổ chỉ số (như VN30 hoặc các chỉ số ngoại).', marketImpact: 'Các kỳ cơ cấu danh mục định kỳ của quỹ ETF thường tạo biến động khối lượng lớn ở phiên ATC với các mã thêm/bớt.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Tỷ giá thị trường tự do', english: 'Parallel / Free Market FX Rate', definition: 'Mức giá mua bán ngoại tệ giao dịch bên ngoài hệ thống ngân hàng thương mại.', marketImpact: 'Khoảng chênh giãn rộng so với tỷ giá ngân hàng thường phản ánh tâm lý găm giữ USD và áp lực tỷ giá gia tăng.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Rủi ro tỷ giá', english: 'Foreign Exchange Risk', definition: 'Nguy cơ lợi nhuận hoặc chi phí trả nợ của doanh nghiệp biến động xấu khi tỷ giá thay đổi ngược chiều kỳ vọng.', marketImpact: 'Các doanh nghiệp vay nợ ngoại tệ lớn dễ ghi nhận lỗ chênh lệch tỷ giá trên BCTC khi USD tăng mạnh.' },
  // --- Trái phiếu & Lợi suất ---
  { pillar: 'Trái phiếu & Lợi suất', term: 'Lợi suất trái phiếu chính phủ', english: 'Government bond yield', definition: 'Tỷ suất sinh lời của TPCP, được coi là lãi suất phi rủi ro.', marketImpact: 'Lợi suất tăng làm tăng chi phí vốn, kéo định giá cổ phiếu xuống.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Đường cong lợi suất', english: 'Yield curve', definition: 'Đồ thị lợi suất theo các kỳ hạn khác nhau.', marketImpact: 'Đường cong đảo ngược thường báo hiệu suy thoái.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Trái phiếu doanh nghiệp', english: 'Corporate bond', definition: 'Công cụ nợ do doanh nghiệp phát hành để huy động vốn.', marketImpact: 'Rủi ro chậm trả nợ gốc/lãi ảnh hưởng mạnh tới nhóm BĐS.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Coupon', english: 'Coupon rate', definition: 'Lãi suất danh nghĩa trái phiếu trả định kỳ trên mệnh giá.', marketImpact: 'Coupon quá cao so với mặt bằng là dấu hiệu rủi ro tín dụng.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Thời gian đáo hạn bình quân', english: 'Duration', definition: 'Đo độ nhạy giá trái phiếu với thay đổi lãi suất.', marketImpact: 'Duration càng dài, giá trái phiếu càng biến động khi lãi suất thay đổi.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Mệnh giá trái phiếu', english: 'Face Value / Par Value', definition: 'Giá trị gốc ghi trên trái phiếu mà tổ chức phát hành cam kết hoàn trả khi đáo hạn (thường là 100.000đ đối với TPCP hoặc phát hành công chúng; trái phiếu riêng lẻ có quy định riêng theo từng thời kỳ).', marketImpact: 'Là cơ sở tính tiền lãi coupon; giá mua bán thực tế trên thị trường có thể cao hơn hoặc thấp hơn mệnh giá tùy lãi suất.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Lợi suất đến ngày đáo hạn (YTM)', english: 'Yield to Maturity', definition: 'Tổng tỷ suất sinh lời ước tính hàng năm nếu mua trái phiếu ở thị giá hiện tại và giữ đến khi đáo hạn (giả định tái đầu tư coupon cùng mức lợi suất).', marketImpact: 'Giúp so sánh trực tiếp trái phiếu với lãi suất tiền gửi tiết kiệm hoặc tỷ suất lợi nhuận cổ phiếu (E/P).' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Điểm cơ bản (bps)', english: 'Basis Points', definition: 'Đơn vị đo lường mức thay đổi của lãi suất hoặc lợi suất; 100 bps bằng 1 điểm phần trăm (1 bps = 0,01%).', marketImpact: 'Thường dùng trong báo cáo vĩ mô và ngân hàng trung ương để diễn đạt chính xác các bước tăng/giảm lãi suất nhỏ.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Chênh lệch lợi suất', english: 'Credit Spread', definition: 'Phần lợi suất cao hơn mà trái phiếu doanh nghiệp phải trả so với trái phiếu chính phủ cùng kỳ hạn để bù đắp rủi ro tín dụng.', marketImpact: 'Chênh lệch giãn rộng cho thấy thị trường đang lo ngại hơn về khả năng trả nợ của doanh nghiệp phát hành.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Xếp hạng tín nhiệm', english: 'Credit Rating', definition: 'Đánh giá của tổ chức xếp hạng độc lập về năng lực thanh toán gốc và lãi đúng hạn của tổ chức phát hành hoặc lô trái phiếu.', marketImpact: 'Hạng tín nhiệm càng thấp, doanh nghiệp càng phải chấp nhận trả lãi suất cao để huy động được vốn.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Lãi suất phi rủi ro', english: 'Risk-free Rate', definition: 'Mức sinh lời của tài sản gần như không có rủi ro vỡ nợ; thực tế thường dùng lợi suất TPCP kỳ hạn dài (như 10 năm) làm đại diện.', marketImpact: 'Là đầu vào nền tảng của WACC và định giá DCF; tăng lên sẽ đẩy tỷ lệ chiết khấu cao hơn và kéo định giá cổ phiếu xuống.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Áp lực đáo hạn trái phiếu', english: 'Bond Maturity Wall', definition: 'Tổng giá trị gốc và lãi trái phiếu dồn lại sắp đến hạn thanh toán trong một quý hoặc một năm.', marketImpact: 'Tạo rủi ro thanh khoản và tái cấp vốn cho các doanh nghiệp vay nợ lớn (như bất động sản) khi kênh tín dụng còn chặt.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Trái phiếu phát hành riêng lẻ', english: 'Private Placement Bond', definition: 'Trái phiếu chào bán không đại chúng, chỉ dành cho nhà đầu tư chuyên nghiệp hoặc tổ chức đủ điều kiện theo quy định pháp luật.', marketImpact: 'Mức độ minh bạch thông tin và thanh khoản trên thị trường thứ cấp thường thấp hơn trái phiếu ra công chúng.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Trái phiếu chuyển đổi', english: 'Convertible Bond', definition: 'Trái phiếu cho phép trái chủ quyền chuyển đổi sang cổ phiếu phổ thông theo tỷ lệ và thời điểm đã thỏa thuận trước.', marketImpact: 'Thường có lãi suất coupon thấp hơn nhưng khi chuyển đổi sẽ làm tăng lượng cổ phiếu lưu hành và pha loãng EPS.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Rủi ro chậm trả / vỡ nợ', english: 'Default Risk', definition: 'Rủi ro tổ chức phát hành không thanh toán được đầy đủ hoặc đúng hạn tiền lãi định kỳ và/hoặc nợ gốc khi đến hạn.', marketImpact: 'Dễ kéo giảm niềm tin đối với toàn ngành liên quan và gây áp lực trích lập dự phòng cho các ngân hàng nắm giữ.' },
  // --- Giao dịch & Định giá ---
  { pillar: 'Giao dịch & Định giá', term: 'Margin', english: 'Margin trading', definition: 'Vay tiền CTCK để mua chứng khoán, dùng chính cổ phiếu làm tài sản đảm bảo.', marketImpact: 'Dư nợ margin cao làm thị trường dễ giảm sâu khi bị bán giải chấp.' },
  { pillar: 'Giao dịch & Định giá', term: 'Call margin', english: 'Margin call', definition: 'Yêu cầu bổ sung tài sản khi tỷ lệ ký quỹ xuống dưới ngưỡng duy trì.', marketImpact: 'Bán giải chấp dây chuyền tạo các phiên giảm sàn hàng loạt.' },
  { pillar: 'Giao dịch & Định giá', term: 'Thanh khoản', english: 'Liquidity', definition: 'Khả năng mua bán nhanh mà không làm giá biến động lớn.', marketImpact: 'Thanh khoản thấp khiến tín hiệu giá dễ bị nhiễu.' },
  { pillar: 'Giao dịch & Định giá', term: 'Vốn hóa thị trường', english: 'Market capitalization', definition: 'Giá cổ phiếu nhân với số cổ phiếu đang lưu hành.', marketImpact: 'Nhóm vốn hóa lớn (VN30) dẫn dắt chỉ số VN-Index.' },
  { pillar: 'Giao dịch & Định giá', term: 'Free-float', english: 'Free float', definition: 'Tỷ lệ cổ phiếu tự do chuyển nhượng, không bị cổ đông chiến lược nắm giữ.', marketImpact: 'Free-float thấp làm giảm trọng số trong các rổ chỉ số ETF.' },
  { pillar: 'Giao dịch & Định giá', term: 'Bán giải chấp', english: 'Force Sell / Forced Liquidation', definition: 'Hành động CTCK tự động bán cổ phiếu trong tài khoản margin khi tỷ lệ ký quỹ tụt xuống dưới ngưỡng bắt buộc mà khách hàng chưa bổ sung kịp.', marketImpact: 'Bán giải chấp dây chuyền dễ khuếch đại đà rơi mạnh và tạo các nhịp bán tháo hoảng loạn ngắn hạn.' },
  { pillar: 'Giao dịch & Định giá', term: 'Biên an toàn', english: 'Margin of Safety', definition: 'Khoảng chênh lệch giữa giá trị nội tại ước tính và mức giá mua thấp hơn trên thị trường mà nhà đầu tư sẵn sàng giải ngân.', marketImpact: 'Đóng vai trò vùng đệm giảm thiệt hại khi có sai số trong giả định định giá hoặc biến cố bất ngờ.' },
  { pillar: 'Giao dịch & Định giá', term: 'Cổ phiếu ESOP', english: 'Employee Stock Ownership Plan', definition: 'Cổ phiếu phát hành ưu đãi cho cán bộ nhân viên (thường có giá thấp hơn thị giá và kèm thời gian hạn chế chuyển nhượng).', marketImpact: 'Phát hành ESOP quá dày làm pha loãng quyền lợi cổ đông nhỏ lẻ; ngược lại khi hợp lý sẽ gắn kết nhân sự.' },
  { pillar: 'Giao dịch & Định giá', term: 'Định giá DCF', english: 'Discounted Cash Flow', definition: 'Phương pháp ước tính giá trị nội tại doanh nghiệp bằng cách chiết khấu dòng tiền dự phóng trong tương lai về hiện tại theo tỷ suất phù hợp (như WACC).', marketImpact: 'Rất nhạy với giả định tăng trưởng và lãi suất; thường dùng kết hợp cùng P/E, P/B để tham chiếu.' },
  { pillar: 'Giao dịch & Định giá', term: 'Giá trị doanh nghiệp (EV)', english: 'Enterprise Value', definition: 'Tổng giá trị ước tính để mua lại toàn bộ doanh nghiệp: EV = Vốn hóa thị trường + Tổng nợ vay − Tiền và tương đương tiền.', marketImpact: 'Giúp so sánh công bằng hơn vốn hóa khi các công ty có cơ cấu nợ và lượng tiền mặt khác biệt.' },
  { pillar: 'Giao dịch & Định giá', term: 'Giao dịch thỏa thuận', english: 'Put-through Transaction', definition: 'Giao dịch mua bán theo mức giá và khối lượng do hai bên tự thỏa thuận trước (thường dùng cho lô lớn), không khớp qua sổ lệnh liên tục.', marketImpact: 'Giúp chuyển nhượng lượng cổ phiếu lớn (như sang tay quỹ, hết room ngoại) mà không gây sốc giá trên bảng điện.' },
  { pillar: 'Giao dịch & Định giá', term: 'Lợi nhuận mỗi cổ phiếu (EPS)', english: 'Earnings Per Share', definition: 'Phần lợi nhuận sau thuế dành cho cổ đông phổ thông tính trên mỗi cổ phiếu lưu hành bình quân trong kỳ.', marketImpact: 'Là mẫu số của chỉ số P/E và động lực nền tảng dẫn dắt tăng trưởng giá cổ phiếu dài hạn.' },
  { pillar: 'Giao dịch & Định giá', term: 'Ngày GDKHQ', english: 'Ex-dividend / Ex-rights Date', definition: 'Ngày giao dịch không hưởng quyền — người mua cổ phiếu từ ngày này sẽ không còn nhận cổ tức hoặc quyền mua của đợt chốt danh sách đó.', marketImpact: 'Giá tham chiếu tự động điều chỉnh giảm kỹ thuật; tổng tài sản cổ đông về lý thuyết không đổi tại thời điểm điều chỉnh.' },
  { pillar: 'Giao dịch & Định giá', term: 'Pha loãng cổ phiếu', english: 'Share Dilution', definition: 'Sự suy giảm tỷ lệ sở hữu và EPS của cổ đông hiện hữu khi công ty phát hành thêm cổ phiếu mới (quyền mua, ESOP, chuyển đổi trái phiếu).', marketImpact: 'Có thể gây áp lực giảm giá nếu nguồn vốn mới huy động không tạo ra tăng trưởng lợi nhuận tương xứng.' },
  { pillar: 'Giao dịch & Định giá', term: 'Tỷ suất cổ tức', english: 'Dividend Yield', definition: 'Tỷ lệ phần trăm giữa số cổ tức tiền mặt chi trả hàng năm và thị giá hiện tại của cổ phiếu.', marketImpact: 'Là tiêu chí chính khi chọn cổ phiếu phòng thủ, hưởng dòng tiền đều ở các ngành ổn định (như điện, nước, tiêu dùng).' }
];

/* ---------- 3. CHỈ SỐ & CÔNG THỨC (CÓ NỘI DUNG CHI TIẾT) ----------
   Các trường hiển thị ngoài thẻ: name, group, formula, meaning, warning
   Các trường hiển thị khi bấm vào xem chi tiết: fullName, detail, benchmark, example */
const RATIO_GROUPS = ['Định giá', 'Sinh lời', 'An toàn vốn', 'Ngân hàng'];

const FINANCIAL_RATIOS = [
  {
    name: 'P/E',
    fullName: 'Price to Earnings Ratio — Hệ số giá trên lợi nhuận mỗi cổ phiếu',
    group: 'Định giá',
    formula: 'Giá cổ phiếu / EPS',
    meaning: 'Số năm lợi nhuận cần để “hoàn vốn” với giá hiện tại.',
    warning: 'EPS có lợi nhuận bất thường làm P/E thấp giả tạo.',
    detail: 'P/E đo lường mức giá mà nhà đầu tư sẵn sàng trả cho 1 đồng lợi nhuận tạo ra từ cổ phiếu. P/E thấp có thể cho thấy cổ phiếu đang rẻ, nhưng cũng có thể do thị trường dự báo lợi nhuận doanh nghiệp sắp suy giảm.',
    benchmark: 'Trên sàn Việt Nam, P/E thị trường chung thường dao động vùng 12x – 16x. Ngành tăng trưởng cao (công nghệ, bán lẻ) có thể chấp nhận P/E 18x – 25x; ngành chu kỳ (thép, dầu khí) thường mua khi P/E cao (lợi nhuận đáy) và bán khi P/E thấp (lợi nhuận đỉnh).',
    example: 'Cổ phiếu A có thị giá 30.000đ, EPS 4 quý gần nhất là 3.000đ → P/E = 30.000 / 3.000 = 10 lần. Nếu trung bình ngành là 15 lần, cổ phiếu này đang được định giá chiết khấu 33% so với ngành.'
  },
  {
    name: 'P/B',
    fullName: 'Price to Book Ratio — Hệ số giá trên giá trị sổ sách',
    group: 'Định giá',
    formula: 'Giá cổ phiếu / Giá trị sổ sách mỗi cổ phiếu (BVPS)',
    meaning: 'Thị trường trả giá bao nhiêu cho mỗi đồng vốn chủ sở hữu.',
    warning: 'Tài sản có thể ghi sổ cao hơn giá trị thực (BĐS, nợ xấu ẩn).',
    detail: 'Giá trị sổ sách (Book Value) là phần tài sản ròng còn lại của cổ đông sau khi lấy Tổng tài sản trừ đi Tổng nợ phải trả. P/B đặc biệt hữu ích khi định giá các doanh nghiệp có tài sản thanh khoản cao hoặc lợi nhuận biến động mạnh.',
    benchmark: 'P/B < 1 cho thấy thị giá đang thấp hơn giá trị sổ sách (cần kiểm tra xem doanh nghiệp có đang thua lỗ kéo dài hay không). Các doanh nghiệp đầu ngành có ROE > 20% thường giao dịch ở mức P/B từ 2.5x – 4.0x.',
    example: 'Doanh nghiệp có Vốn chủ sở hữu 2.000 tỷ, lưu hành 100 triệu cổ phiếu → BVPS = 20.000đ/CP. Nếu thị giá là 24.000đ thì P/B = 1.2 lần.'
  },
  {
    name: 'ROE',
    fullName: 'Return on Equity — Tỷ suất sinh lời trên vốn chủ sở hữu',
    group: 'Sinh lời',
    formula: 'Return / Equity (Lợi nhuận sau thuế / Vốn chủ sở hữu bình quân)',
    meaning: 'Hiệu quả sinh lời trên vốn của cổ đông.',
    warning: 'ROE cao nhờ đòn bẩy nợ lớn thì rủi ro cao.',
    detail: `
      <p class="mb-3">ROE đo lường năng lực tạo ra lợi nhuận trên mỗi đồng vốn của cổ đông. Theo phân tích <strong>DuPont</strong>, ROE được tách thành 3 động lực chính:</p>
      <div class="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 mb-2">
        <p class="font-semibold text-amber-800 dark:text-amber-300 mb-3">
          ROE = Net Profit Margin × Asset Turnover × Financial Leverage
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div class="p-2.5 rounded-lg bg-white dark:bg-card border border-amber-100 dark:border-line">
            <p class="font-semibold text-amber-700 dark:text-amber-400">Net Profit Margin</p>
            <p class="text-slate-600 dark:text-slate-300 mt-0.5">Biên lợi nhuận ròng</p>
          </div>
          <div class="p-2.5 rounded-lg bg-white dark:bg-card border border-amber-100 dark:border-line">
            <p class="font-semibold text-amber-700 dark:text-amber-400">Asset Turnover</p>
            <p class="text-slate-600 dark:text-slate-300 mt-0.5">Vòng quay tài sản</p>
          </div>
          <div class="p-2.5 rounded-lg bg-white dark:bg-card border border-amber-100 dark:border-line">
            <p class="font-semibold text-amber-700 dark:text-amber-400">Financial Leverage</p>
            <p class="text-slate-600 dark:text-slate-300 mt-0.5">Đòn bẩy tài chính</p>
          </div>
        </div>
      </div>
    `,
    benchmark: 'Doanh nghiệp chất lượng cao thường duy trì ROE ổn định trên 15% – 20%/năm liên tục trong 3–5 năm. Nếu ROE thấp hơn lãi suất tiết kiệm ngân hàng (5–6%), doanh nghiệp đang sử dụng vốn kém hiệu quả.',
    example: 'Vốn chủ sở hữu đầu năm 1.000 tỷ, cuối năm 1.200 tỷ (bình quân 1.100 tỷ), LNST cả năm đạt 220 tỷ → ROE = 220 / 1.100 = 20%.'
  },
  {
    name: 'ROA',
    fullName: 'Return on Assets — Tỷ suất sinh lời trên tổng tài sản',
    group: 'Sinh lời',
    formula: 'LNST / Tổng tài sản bình quân',
    meaning: 'Hiệu quả sử dụng toàn bộ tài sản (bao gồm cả vốn chủ và nợ vay).',
    warning: 'Không so sánh ROA giữa ngân hàng và doanh nghiệp sản xuất.',
    detail: 'ROA cho biết cứ 100 đồng tài sản đưa vào vận hành thì tạo ra bao nhiêu đồng lợi nhuận ròng. Chỉ số này giúp loại bỏ sự “thổi phồng” hiệu quả do vay nợ nhiều gây ra ở chỉ số ROE.',
    benchmark: 'Doanh nghiệp sản xuất/tiêu dùng tốt thường có ROA > 8% – 10%. Riêng ngành ngân hàng do đặc thù đòn bẩy tài sản rất lớn nên ROA chỉ dao động quanh mức 1.2% – 2.2% là đã rất xuất sắc.',
    example: 'Tổng tài sản bình quân 5.000 tỷ, LNST đạt 450 tỷ → ROA = 9%. Nếu ROE cùng kỳ là 18%, suy ra doanh nghiệp đang dùng đòn bẩy Tổng tài sản gấp 2 lần Vốn chủ sở hữu.'
  },
  {
    name: 'Biên lợi nhuận gộp',
    fullName: 'Gross Profit Margin — Tỷ suất lợi nhuận gộp',
    group: 'Sinh lời',
    formula: '(Doanh thu thuần − Giá vốn hàng bán) / Doanh thu thuần',
    meaning: 'Khả năng định giá bán, lợi thế cạnh tranh và kiểm soát chi phí sản xuất.',
    warning: 'Biên gộp tăng đột biến một quý có thể do hoàn nhập dự phòng.',
    detail: 'Biên lợi nhuận gộp phản ánh trực tiếp sức mạnh thương hiệu và vị thế của doanh nghiệp trong chuỗi giá trị. Doanh nghiệp có lợi thế độc quyền hoặc sản phẩm khác biệt sẽ duy trì được biên gộp cao và ít bị bào mòn khi giá nguyên liệu biến động.',
    benchmark: 'Tùy thuộc đặc thù ngành: Phần mềm/Dược phẩm thường đạt 40% – 65%; Hàng tiêu dùng nhanh 25% – 35%; Bán lẻ/Thép/Xây dựng thường mỏng hơn, khoảng 8% – 18%.',
    example: 'Doanh thu thuần 1.000 tỷ, giá vốn hàng bán 720 tỷ → Lợi nhuận gộp = 280 tỷ → Biên lợi nhuận gộp = 28%.'
  },
  {
    name: 'D/E',
    fullName: 'Debt to Equity Ratio — Hệ số nợ vay trên vốn chủ sở hữu',
    group: 'An toàn vốn',
    formula: 'Tổng nợ vay (ngắn hạn + dài hạn) / Vốn chủ sở hữu',
    meaning: 'Mức độ sử dụng đòn bẩy tài chính và áp lực trả lãi vay.',
    warning: 'Bỏ sót nợ ngoài bảng hoặc trái phiếu sắp đáo hạn.',
    detail: 'D/E cho thấy sự cân đối giữa nguồn vốn đi vay (có trả lãi) và vốn tự có của cổ đông. Trong giai đoạn lãi suất tăng cao, các doanh nghiệp có D/E lớn sẽ bị chi phí tài chính bào mòn đáng kể lợi nhuận.',
    benchmark: 'Ngành sản xuất, tiêu dùng an toàn khi D/E < 1.0 lần. Ngành bất động sản, xây dựng hạ tầng thường chấp nhận D/E từ 1.0 – 2.0 lần nhưng cần đối chiếu thêm lượng tiền mặt sẵn có.',
    example: 'Doanh nghiệp có nợ vay ngắn hạn 400 tỷ, nợ vay dài hạn 600 tỷ, Vốn chủ sở hữu 1.250 tỷ → D/E = (400 + 600) / 1.250 = 0.8 lần.'
  },
  {
    name: 'CFO/LNST',
    fullName: 'Operating Cash Flow to Net Income — Tỷ lệ dòng tiền kinh doanh trên lợi nhuận',
    group: 'An toàn vốn',
    formula: 'Lưu chuyển tiền thuần từ HĐKD / Lợi nhuận sau thuế',
    meaning: 'Đo lường chất lượng lợi nhuận: lãi trên sổ sách có thu được tiền thật hay không.',
    warning: 'CFO âm nhiều kỳ liên tiếp dù báo lãi lớn là dấu hiệu cảnh báo rủi ro.',
    detail: 'Lợi nhuận kế toán có thể bị làm đẹp thông qua việc bán chịu (tăng khoản phải thu) hoặc định giá lại tài sản. Chỉ số CFO/LNST kiểm chứng xem dòng tiền mặt thực tế có chảy về két của doanh nghiệp tương xứng với lợi nhuận báo cáo hay không.',
    benchmark: 'Doanh nghiệp khỏe mạnh thường có tỷ lệ CFO/LNST ≥ 0.8 – 1.0 lần (tính trung bình 3 năm để loại bỏ yếu tố mùa vụ vốn lưu động).',
    example: 'LNST cả năm là 500 tỷ, Lưu chuyển tiền thuần từ HĐKD đạt 620 tỷ → CFO/LNST = 1.24 lần, cho thấy chất lượng lợi nhuận rất thực chất.'
  },
  {
    name: 'WACC',
    fullName: 'Weighted Average Cost of Capital — Chi phí sử dụng vốn bình quân gia quyền',
    group: 'Định giá',
    formula: '(E/V × Re) + [D/V × Rd × (1 − t)]',
    meaning: 'Tỷ suất sinh lời tối thiểu doanh nghiệp phải đạt được, dùng làm lãi suất chiết khấu trong DCF.',
    warning: 'Thay đổi nhỏ 0.5% – 1% trong WACC làm kết quả định giá DCF lệch rất lớn.',
    detail: 'Trong đó: E là giá trị vốn chủ, D là tổng nợ vay, V = E + D; Re là chi phí vốn cổ phần (tính theo mô hình CAPM); Rd là lãi suất vay bình quân và t là thuế suất thuế TNDN (20%).',
    benchmark: 'Tại thị trường Việt Nam, WACC của các doanh nghiệp niêm yết thường nằm trong khoảng 9.5% – 13.5% tùy mức độ rủi ro ngành và tỷ lệ vay nợ.',
    example: 'Cơ cấu vốn 60% vốn chủ (Re = 13%) và 40% nợ vay (Rd = 8%, thuế 20%) → WACC = 0.6×13% + 0.4×8%×(1 − 0.2) = 10.36%.'
  },
  {
    name: 'NIM',
    fullName: 'Net Interest Margin — Biên lãi ròng ngân hàng',
    group: 'Ngân hàng',
    formula: 'Thu nhập lãi thuần / Tài sản sinh lãi bình quân',
    meaning: 'Chênh lệch giữa lãi suất đầu ra (cho vay, đầu tư trái phiếu) và chi phí huy động đầu vào.',
    warning: 'NIM cao bất thường có thể đến từ việc đẩy mạnh cho vay tín chấp rủi ro cao.',
    detail: 'NIM là động cơ tạo lợi nhuận cốt lõi của hoạt động ngân hàng truyền thống. Ngân hàng nào có tỷ lệ tiền gửi không kỳ hạn (CASA) cao sẽ có chi phí vốn đầu vào rẻ, từ đó duy trì được NIM vượt trội.',
    benchmark: 'Tại Việt Nam, nhóm ngân hàng quốc doanh có NIM quanh mức 2.6% – 3.2%; nhóm ngân hàng tư nhân năng động có thể đạt NIM từ 3.8% – 5.5%.',
    example: 'Ngân hàng có thu nhập lãi thuần cả năm 36.000 tỷ trên quy mô tài sản sinh lãi bình quân 900.000 tỷ → NIM = 4.0%.'
  },
  {
    name: 'EPS',
    fullName: 'Earnings Per Share — Lợi nhuận trên mỗi cổ phiếu',
    group: 'Định giá',
    level: 'Cơ bản',
    formula: 'LNST cho cổ đông phổ thông / Số CP lưu hành bình quân',
    meaning: 'Phần lợi nhuận ròng tạo ra trên mỗi cổ phiếu đang lưu hành trong kỳ.',
    detail: 'EPS là mẫu số trực tiếp của hệ số P/E và thường phản ánh tốc độ tạo lợi nhuận cốt lõi trên mỗi cổ phần. Trong thực tế BCTC tại Việt Nam, khi tính EPS cơ bản doanh nghiệp thường phải trừ phần trích lập quỹ khen thưởng, phúc lợi khỏi lợi nhuận sau thuế của cổ đông công ty mẹ.',
    benchmark: 'Không có con số cố định tốt cho mọi mã vì còn phụ thuộc thị giá; điều quan trọng là EPS tăng trưởng đều qua các năm (thường từ 15%/năm trở lên với nhóm tăng trưởng) và không bị pha loãng quá nhanh do phát hành thêm.',
    example: 'LNST phân bổ cho cổ đông phổ thông cả năm là 350 tỷ, số CP phổ thông lưu hành bình quân là 100 triệu CP → EPS = 350 tỷ / 100 triệu = 3.500 đồng/CP.'
  },
  {
    name: 'P/S',
    fullName: 'Price to Sales Ratio — Hệ số giá trên doanh thu',
    group: 'Định giá',
    level: 'Cơ bản',
    formula: 'Vốn hóa thị trường / Doanh thu thuần (4 quý gần nhất)',
    meaning: 'Thị trường đang trả bao nhiêu đồng cho mỗi đồng doanh thu bán hàng.',
    detail: 'P/S đặc biệt hữu ích khi định giá các doanh nghiệp đang tăng trưởng nóng, doanh nghiệp bán lẻ hoặc công ty tạm thời lợi nhuận mỏng/lỗ (khi P/E không dùng được), vì doanh thu ít chịu tác động của các khoản bút toán lợi nhuận bất thường hơn.',
    benchmark: 'Mức P/S hợp lý phụ thuộc mạnh vào biên lợi nhuận của ngành: ngành bán lẻ biên mỏng thường có P/S khoảng 0.3x – 1.2x; ngành công nghệ hoặc tiêu dùng biên lợi nhuận cao có thể giao dịch ở mức 2.0x – 5.0x+.',
    example: 'Cổ phiếu có thị giá 25.000đ, lưu hành 400 triệu CP (vốn hóa 10.000 tỷ), doanh thu thuần 4 quý đạt 5.000 tỷ → P/S = 10.000 / 5.000 = 2.0 lần.'
  },
  {
    name: 'EV/EBITDA',
    fullName: 'Enterprise Value to EBITDA — Giá trị doanh nghiệp trên EBITDA',
    group: 'Định giá',
    level: 'Nâng cao',
    formula: 'EV / EBITDA (với EV = Vốn hóa + Nợ vay − Tiền mặt)',
    meaning: 'So sánh định giá giữa các công ty có mức vay nợ và chính sách khấu hao khác nhau.',
    detail: 'EV (Giá trị doanh nghiệp) ước tính tổng chi phí mua lại toàn bộ doanh nghiệp (gồm vốn hóa + tổng nợ vay ngắn/dài hạn − tiền và tương đương tiền; có thể cộng thêm lợi ích cổ đông không kiểm soát và cổ phiếu ưu đãi nếu có). EBITDA là lợi nhuận trước lãi vay, thuế và khấu hao, giúp loại bỏ sự khác biệt về cấu trúc vốn và chu kỳ khấu hao nhà máy.',
    benchmark: 'Nhóm sản xuất công nghiệp, vật liệu hoặc hạ tầng thường được tham chiếu quanh vùng 5x – 10x tùy chu kỳ ngành và mặt bằng lãi suất. EV/EBITDA càng thấp so với lịch sử và trung bình ngành thì mức định giá càng hấp dẫn (nếu dòng tiền ổn định).',
    example: 'Vốn hóa 10.000 tỷ, tổng nợ vay 3.000 tỷ, tiền mặt 1.000 tỷ → EV = 12.000 tỷ. EBITDA cả năm là 2.000 tỷ → EV/EBITDA = 12.000 / 2.000 = 6.0 lần.'
  },
  {
    name: 'PEG',
    fullName: 'Price/Earnings to Growth — P/E điều chỉnh theo tốc độ tăng trưởng',
    group: 'Định giá',
    level: 'Nâng cao',
    formula: 'P/E / Tốc độ tăng trưởng EPS dự phóng (%)',
    meaning: 'Đánh giá xem mức P/E hiện tại có đang “đắt” so với tốc độ tăng trưởng hay không.',
    detail: 'P/E cao chưa chắc đã đắt nếu lợi nhuận doanh nghiệp cũng tăng trưởng rất nhanh. PEG bổ sung yếu tố tăng trưởng để so sánh công bằng hơn giữa một cổ phiếu tăng chậm giá rẻ và một cổ phiếu tăng mạnh giá cao. Quy ước thường lấy phần số phần trăm của tốc độ tăng trưởng (ví dụ tăng 20% thì chia cho 20).',
    benchmark: 'Theo quy tắc tham khảo kinh điển của Peter Lynch: PEG quanh 1.0 được xem là định giá hợp lý so với tăng trưởng; dưới 1.0 thường được coi là hấp dẫn; trên 1.5 – 2.0 có thể đang phản ánh kỳ vọng hơi cao.',
    example: 'Cổ phiếu đang giao dịch ở P/E = 18 lần, tốc độ tăng trưởng EPS dự phóng trung bình 3 năm tới là 20%/năm → PEG = 18 / 20 = 0.9 lần.'
  },
  {
    name: 'Tỷ suất cổ tức',
    fullName: 'Dividend Yield — Tỷ suất cổ tức tiền mặt',
    group: 'Định giá',
    level: 'Cơ bản',
    formula: 'Cổ tức tiền mặt mỗi CP (năm) / Thị giá cổ phiếu',
    meaning: 'Tỷ lệ sinh lời hàng năm nhà đầu tư nhận được riêng từ cổ tức tiền mặt.',
    detail: 'Chỉ số này chỉ tính phần cổ tức trả bằng tiền mặt, không gộp cổ tức bằng cổ phiếu hay cổ phiếu thưởng. Nó giúp so sánh trực tiếp dòng tiền thu về từ cổ phiếu phòng thủ với lãi suất gửi tiết kiệm ngân hàng hoặc lợi suất trái phiếu.',
    benchmark: 'Các doanh nghiệp trưởng thành, dòng tiền đều (điện, nước, khu công nghiệp, hàng tiêu dùng) thường có tỷ suất cổ tức tiền mặt khoảng 4% – 8%/năm. Cần kiểm tra xem công ty có duy trì đều đặn qua nhiều năm hay chỉ chia đột biến một lần.',
    example: 'Cổ phiếu chi trả cổ tức tiền mặt tổng cộng 2.500 đồng/CP trong năm, thị giá hiện tại 50.000 đồng/CP → Tỷ suất cổ tức = 2.500 / 50.000 = 5.0%/năm.'
  },
  {
    name: 'Biên lợi nhuận ròng',
    fullName: 'Net Profit Margin — Tỷ suất lợi nhuận ròng',
    group: 'Sinh lời',
    level: 'Cơ bản',
    formula: 'Lợi nhuận sau thuế / Doanh thu thuần',
    meaning: 'Sau khi trừ hết mọi chi phí và thuế, 100 đồng doanh thu giữ lại được bao nhiêu đồng lãi ròng.',
    detail: 'Đây là một trong 3 mảnh ghép của mô hình DuPont (cùng với Vòng quay tài sản và Đòn bẩy tài chính) tạo nên ROE. Chỉ số này phản ánh kết quả cuối cùng của cả khâu giá vốn, chi phí bán hàng, quản lý, chi phí lãi vay lẫn thuế.',
    benchmark: 'Biên ròng thay đổi rất lớn theo ngành: bán lẻ, phân phối thường chỉ khoảng 1% – 5%; sản xuất công nghiệp 8% – 15%; phần mềm, cảng biển, tiện ích hoặc dược phẩm có thể đạt 15% – 30%+.',
    example: 'Doanh thu thuần 2.000 tỷ, LNST đạt 240 tỷ → Biên lợi nhuận ròng = 240 / 2.000 = 12%.'
  },
  {
    name: 'Biên EBIT',
    fullName: 'Operating Profit Margin — Biên lợi nhuận hoạt động',
    group: 'Sinh lời',
    level: 'Cơ bản',
    formula: 'EBIT / Doanh thu thuần',
    meaning: 'Đo lường khả năng sinh lời từ hoạt động kinh doanh cốt lõi trước chi phí lãi vay và thuế.',
    detail: 'EBIT (Lợi nhuận trước lãi vay và thuế) giúp loại bỏ ảnh hưởng của cấu trúc vay nợ và chính sách ưu đãi thuế khi so sánh hiệu quả vận hành giữa hai doanh nghiệp cùng ngành. Một công ty có biên gộp ổn định nhưng biên EBIT giảm dần thường do chi phí bán hàng hoặc quản lý phình to.',
    benchmark: 'Nên so sánh theo xu hướng 3–5 năm của chính doanh nghiệp và đối chiếu với các đối thủ trực tiếp cùng ngành. Xu hướng biên EBIT mở rộng đều thường là dấu hiệu lợi thế quy mô phát huy tác dụng.',
    example: 'Doanh thu thuần 2.000 tỷ, lợi nhuận trước lãi vay và thuế (EBIT) là 320 tỷ → Biên EBIT = 320 / 2.000 = 16%.'
  },
  {
    name: 'ROIC',
    fullName: 'Return on Invested Capital — Tỷ suất sinh lời trên vốn đầu tư',
    group: 'Sinh lời',
    level: 'Nâng cao',
    formula: 'NOPAT / Vốn đầu tư bình quân',
    meaning: 'Hiệu quả sinh lời của toàn bộ phần vốn thực sự bỏ vào hoạt động kinh doanh cốt lõi.',
    detail: 'Trong đó NOPAT = EBIT × (1 − thuế suất thuế TNDN), còn Vốn đầu tư = Tổng nợ vay + Vốn chủ sở hữu − Tiền mặt dư thừa không dùng cho vận hành. So sánh trực tiếp ROIC với WACC cho biết doanh nghiệp đang thực sự tạo ra giá trị (ROIC > WACC) hay phá hủy giá trị cho cổ đông.',
    benchmark: 'Thường các doanh nghiệp có lợi thế cạnh tranh bền vững duy trì ROIC cao hơn WACC ít nhất 2–5 điểm phần trăm qua nhiều năm (trên sàn thường tương ứng mức ROIC từ 12% – 18%+ tùy ngành).',
    example: 'EBIT = 400 tỷ (thuế 20%) → NOPAT = 320 tỷ. Nợ vay 1.200 tỷ + Vốn chủ 1.400 tỷ − Tiền 600 tỷ = 2.000 tỷ vốn đầu tư → ROIC = 320 / 2.000 = 16%.'
  },
  {
    name: 'Vòng quay tài sản',
    fullName: 'Asset Turnover — Hệ số vòng quay tổng tài sản',
    group: 'Sinh lời',
    level: 'Cơ bản',
    formula: 'Doanh thu thuần / Tổng tài sản bình quân',
    meaning: 'Mỗi đồng tài sản của doanh nghiệp tạo ra được bao nhiêu đồng doanh thu trong năm.',
    detail: 'Đây là mảnh ghép thứ hai trong mô hình DuPont của ROE. Với các ngành biên lợi nhuận mỏng như bán lẻ hay phân phối, doanh nghiệp bắt buộc phải tối ưu vòng quay tài sản nhanh để vẫn đạt được ROE cao.',
    benchmark: 'Ngành bán lẻ, thương mại thường có vòng quay cao (1.5 – 3.0+ vòng/năm); ngành nặng tài sản như điện, cảng biển, bất động sản thường thấp hơn nhiều (khoảng 0.2 – 0.8 vòng/năm).',
    example: 'Doanh thu thuần cả năm đạt 6.000 tỷ, tổng tài sản bình quân là 4.000 tỷ → Vòng quay tài sản = 6.000 / 4.000 = 1.5 vòng/năm.'
  },
  {
    name: 'Thanh toán hiện hành',
    fullName: 'Current Ratio — Hệ số thanh toán ngắn hạn',
    group: 'An toàn vốn',
    level: 'Cơ bản',
    formula: 'Tài sản ngắn hạn / Nợ ngắn hạn',
    meaning: 'Khả năng dùng toàn bộ tài sản ngắn hạn để thanh toán các khoản nợ sắp đến hạn trong vòng 1 năm.',
    detail: 'Chỉ số đo lường sức khỏe thanh khoản cơ bản nhất trên bảng cân đối kế toán. Tài sản ngắn hạn gồm tiền mặt, đầu tư tài chính ngắn hạn, khoản phải thu và hàng tồn kho. Nếu tỷ lệ này dưới 1 nghĩa là vốn lưu động đang âm — cần kiểm tra kỹ xem đó là đặc thù chiếm dụng vốn nhà cung cấp hay áp lực thiếu hụt tiền.',
    benchmark: 'Mức an toàn tham khảo chung thường từ 1.2 – 2.0 lần đối với doanh nghiệp sản xuất, thương mại. Riêng một số chuỗi bán lẻ lớn vẫn vận hành tốt ở mức gần 1.0 nhờ thu tiền mặt ngay từ khách hàng.',
    example: 'Tài sản ngắn hạn 1.800 tỷ, nợ ngắn hạn 1.200 tỷ → Hệ số thanh toán hiện hành = 1.800 / 1.200 = 1.5 lần.'
  },
  {
    name: 'Thanh toán nhanh',
    fullName: 'Quick Ratio — Hệ số thanh toán nhanh',
    group: 'An toàn vốn',
    level: 'Cơ bản',
    formula: '(Tài sản ngắn hạn − Hàng tồn kho) / Nợ ngắn hạn',
    meaning: 'Khả năng trả nợ ngắn hạn ngay lập tức mà không cần phụ thuộc vào việc bán hết hàng tồn kho.',
    detail: 'Khắt khe hơn thanh toán hiện hành vì loại bỏ hàng tồn kho — khoản mục thường khó chuyển đổi thành tiền mặt nhanh khi thị trường suy giảm hoặc sản phẩm lỗi thời.',
    benchmark: 'Thường mức ≥ 0.8 – 1.0 lần được xem là khá an toàn cho đa số doanh nghiệp phi tài chính. Nếu Thanh toán hiện hành cao nhưng Thanh toán nhanh rất thấp, phần lớn tài sản ngắn hạn đang kẹt trong hàng tồn kho.',
    example: 'Tài sản ngắn hạn 1.800 tỷ, hàng tồn kho 600 tỷ, nợ ngắn hạn 1.200 tỷ → Thanh toán nhanh = (1.800 − 600) / 1.200 = 1.0 lần.'
  },
  {
    name: 'Hệ số thanh toán lãi vay (ICR)',
    fullName: 'Interest Coverage Ratio — Khả năng thanh toán chi phí lãi vay',
    group: 'An toàn vốn',
    level: 'Cơ bản',
    formula: 'EBIT / Chi phí lãi vay',
    meaning: 'Lợi nhuận hoạt động lớn gấp mấy lần số tiền lãi vay phải trả trong kỳ.',
    detail: 'Nếu hệ số D/E cho biết quy mô nợ vay, thì ICR trực tiếp trả lời câu hỏi doanh nghiệp có đủ sức gánh tiền lãi từ hoạt động kinh doanh chính hay không. Chỉ số này đặc biệt quan trọng khi mặt bằng lãi suất ngân hàng tăng cao.',
    benchmark: 'Mức an toàn tham khảo thường là trên 3.0 – 5.0 lần. Khi ICR tụt xuống dưới 1.5 lần, doanh nghiệp đối mặt rủi ro căng thẳng dòng tiền trả lãi nếu lợi nhuận sụt giảm nhẹ.',
    example: 'EBIT cả năm là 300 tỷ, chi phí lãi vay phải trả là 60 tỷ → ICR = 300 / 60 = 5.0 lần.'
  },
  {
    name: 'Nợ ròng / EBITDA',
    fullName: 'Net Debt to EBITDA — Số năm cần để trả hết nợ ròng',
    group: 'An toàn vốn',
    level: 'Nâng cao',
    formula: '(Tổng nợ vay − Tiền & tương đương tiền) / EBITDA',
    meaning: 'Ước tính cần khoảng bao nhiêu năm dòng tiền hoạt động trước thuế, lãi vay để trả hết phần nợ ròng.',
    detail: 'So với D/E, chỉ số này xét đến cả lượng tiền mặt doanh nghiệp đang nắm giữ và khả năng tạo tiền thực tế (qua EBITDA). Nếu giá trị âm nghĩa là tiền mặt đang lớn hơn tổng nợ vay (bảng cân đối rất lành mạnh).',
    benchmark: 'Với doanh nghiệp sản xuất và dịch vụ, mức dưới 2.0 – 3.0 lần thường được coi là trong ngưỡng kiểm soát. Các ngành có dòng tiền ổn định theo hợp đồng dài hạn (như điện, hạ tầng) có thể chấp nhận mức cao hơn.',
    example: 'Tổng nợ vay 4.500 tỷ, tiền mặt 1.500 tỷ (nợ ròng 3.000 tỷ), EBITDA đạt 1.500 tỷ → Nợ ròng / EBITDA = 3.000 / 1.500 = 2.0 lần.'
  },
  {
    name: 'Dòng tiền tự do (FCF)',
    fullName: 'Free Cash Flow — Dòng tiền tự do',
    group: 'An toàn vốn',
    level: 'Nâng cao',
    formula: 'CFO − Chi tiêu vốn đầu tư (CapEx)',
    meaning: 'Lượng tiền mặt thực sự còn dư lại sau khi đã chi trả để duy trì và mở rộng tài sản cố định.',
    detail: 'FCF là nguồn tiền thật mà doanh nghiệp có thể dùng để chia cổ tức tiền mặt, mua lại cổ phiếu quỹ, trả bớt nợ vay hoặc đầu tư M&A mà không phải đi vay thêm. Đây cũng là đầu vào cốt lõi của mô hình định giá DCF.',
    benchmark: 'Doanh nghiệp trưởng thành lý tưởng có FCF dương ổn định nhiều năm liên tiếp. Lưu ý với doanh nghiệp đang mở rộng nhà máy lớn, FCF có thể tạm âm trong 1–2 năm xây dựng trước khi bứt phá khi dự án đi vào vận hành.',
    example: 'Lưu chuyển tiền thuần từ HĐKD (CFO) là 900 tỷ, chi mua sắm/xây dựng TSCĐ (CapEx) là 350 tỷ → FCF = 900 − 350 = 550 tỷ.'
  },
  {
    name: 'CASA',
    fullName: 'Current Account Savings Account — Tỷ lệ tiền gửi không kỳ hạn',
    group: 'Ngân hàng',
    level: 'Cơ bản',
    formula: 'Tiền gửi không kỳ hạn / Tổng tiền gửi khách hàng',
    meaning: 'Đo lường tỷ trọng nguồn vốn huy động giá rẻ nhất của ngân hàng.',
    detail: 'Tiền gửi thanh toán không kỳ hạn thường chỉ phải trả lãi suất rất thấp so với tiền gửi có kỳ hạn. Nhờ vậy, ngân hàng sở hữu CASA cao có chi phí vốn đầu vào rẻ hơn đối thủ, từ đó dễ mở rộng biên lãi ròng (NIM) và có lợi thế khi cạnh tranh lãi suất cho vay.',
    benchmark: 'Trên thị trường ngân hàng Việt Nam, nhóm dẫn đầu về chuyển đổi số và tệp khách hàng doanh nghiệp thường đạt CASA quanh 30% – 45%+; mức trung bình ngành thường dao động khoảng 15% – 25% tùy chu kỳ lãi suất.',
    example: 'Tiền gửi không kỳ hạn là 120.000 tỷ trên tổng tiền gửi khách hàng 300.000 tỷ → CASA = 120.000 / 300.000 = 40%.'
  },
  {
    name: 'Bao phủ nợ xấu (LLCR)',
    fullName: 'Loan Loss Coverage Ratio — Tỷ lệ bao phủ nợ xấu',
    group: 'Ngân hàng',
    level: 'Nâng cao',
    formula: 'Quỹ dự phòng rủi ro tín dụng / Tổng nợ xấu (Nhóm 3–5)',
    meaning: 'Cho biết bộ đệm dự phòng hiện có đủ bù đắp bao nhiêu phần trăm quy mô nợ xấu nội bảng.',
    detail: 'Tỷ lệ bao phủ nợ xấu càng cao thì ngân hàng càng chủ động xử lý các khoản nợ khó đòi mà ít làm xói mòn lợi nhuận các quý sau. Chỉ số này luôn nên đọc song song với Tỷ lệ nợ xấu (NPL) và nợ nhóm 2 (cần chú ý).',
    benchmark: 'Các ngân hàng quản trị rủi ro thận trọng thường hướng tới mức bao phủ trên 100%; nhóm dẫn đầu có thể duy trì khoảng 120% – 200%+ trong giai đoạn kinh tế thuận lợi. Dưới 60% – 70% thường được coi là bộ đệm khá mỏng.',
    example: 'Quỹ dự phòng rủi ro cho vay khách hàng là 8.400 tỷ, tổng nợ xấu nhóm 3–5 là 6.000 tỷ → LLCR = 8.400 / 6.000 = 140%.'
  },
  {
    name: 'CIR',
    fullName: 'Cost-to-Income Ratio — Tỷ lệ chi phí hoạt động trên thu nhập',
    group: 'Ngân hàng',
    level: 'Cơ bản',
    formula: 'Chi phí hoạt động / Tổng thu nhập hoạt động (TOI)',
    meaning: 'Ngân hàng phải tốn bao nhiêu đồng chi phí vận hành để tạo ra 100 đồng thu nhập.',
    detail: 'Chi phí hoạt động gồm lương nhân viên, thuê mặt bằng, công nghệ thông tin và khấu hao. CIR giảm dần theo thời gian thường phản ánh hiệu quả số hóa và khả năng tối ưu mạng lưới chi nhánh của ngân hàng (lưu ý chỉ số này chưa tính chi phí dự phòng rủi ro tín dụng).',
    benchmark: 'Mức CIR càng thấp càng hiệu quả; tại Việt Nam các ngân hàng vận hành tốt thường giữ CIR quanh 28% – 40%, tùy vào mô hình tập trung khách hàng doanh nghiệp hay bán lẻ.',
    example: 'Chi phí hoạt động cả năm là 14.000 tỷ, tổng thu nhập hoạt động (TOI) đạt 40.000 tỷ → CIR = 14.000 / 40.000 = 35%.'
  },
  {
    name: 'CAR',
    fullName: 'Capital Adequacy Ratio — Hệ số an toàn vốn',
    group: 'Ngân hàng',
    level: 'Nâng cao',
    formula: 'Vốn tự có / Tổng tài sản có rủi ro quy đổi (RWA)',
    meaning: 'Đo lường sức chống chịu của vốn tự có trước các cú sốc thua lỗ tín dụng và thị trường.',
    detail: 'Khác với doanh nghiệp thường dùng D/E, ngân hàng chịu sự giám sát chặt chẽ qua CAR. Vốn tự có bao gồm vốn điều lệ, lợi nhuận giữ lại và một số công cụ nợ thứ cấp đủ điều kiện; mỗi loại tài sản cho vay sẽ có hệ số rủi ro riêng khi tính RWA.',
    benchmark: 'Theo thông lệ chuẩn Basel II áp dụng tại Việt Nam, ngưỡng tối thiểu thường là 8% (quy định cụ thể có thể điều chỉnh theo từng giai đoạn của NHNN). Các ngân hàng có bộ đệm vốn khỏe thường duy trì khoảng 10% – 14%+, qua đó cũng có lợi thế khi phân bổ hạn mức tăng trưởng tín dụng.',
    example: 'Ngân hàng có vốn tự có 66.000 tỷ và tổng tài sản có rủi ro quy đổi (RWA) là 550.000 tỷ → CAR = 66.000 / 550.000 = 12%.'
  },
  {
    name: 'Tỷ lệ nợ xấu NPL',
    fullName: 'Non-Performing Loan Ratio — Tỷ lệ nợ xấu nội bảng',
    group: 'Ngân hàng',
    formula: '(Nợ nhóm 3 + Nợ nhóm 4 + Nợ nhóm 5) / Tổng dư nợ cho vay khách hàng',
    meaning: 'Đo lường chất lượng danh mục tín dụng và rủi ro mất vốn của ngân hàng.',
    warning: 'Nợ được cơ cấu giữ nguyên nhóm và nợ nhóm 2 (cần chú ý) tăng mạnh là nguồn phát sinh nợ xấu tương lai.',
    detail: 'Nợ ngân hàng chia làm 5 nhóm: Nhóm 1 (Đủ tiêu chuẩn), Nhóm 2 (Cần chú ý - quá hạn 10–90 ngày), Nhóm 3 (Dưới tiêu chuẩn), Nhóm 4 (Nghi ngờ) và Nhóm 5 (Có khả năng mất vốn).',
    benchmark: 'Ngân hàng quản trị rủi ro tốt thường giữ NPL dưới 1.5% và tỷ lệ bao phủ nợ xấu (Quỹ dự phòng / Nợ xấu) trên 100% – 150%.',
    example: 'Tổng dư nợ cho vay 500.000 tỷ, trong đó nợ nhóm 3–5 là 6.000 tỷ → NPL = 6.000 / 500.000 = 1.2%.'
  }
];

/* ---------- 4. TRỌN BỘ 44 MẪU HÌNH NẾN NHẬT ----------
   trend: 'down' | 'up' | 'flat' (tự động vẽ 2 nến dẫn xu hướng mờ phía trước)
   level: 'support' | 'resistance' | null (vẽ đường hỗ trợ/kháng cự nét đứt)
   candles: mảng tọa độ [0..100] (0 là đỉnh khung vẽ, 100 là đáy khung vẽ)
   image: (tùy chọn) đường dẫn ảnh thật nếu muốn thay thế hình vẽ SVG */
const CANDLE_GROUPS = [
  'Đảo chiều 1 nến',
  'Đảo chiều 2 nến',
  'Đảo chiều 3 nến',
  'Mô hình Tiếp diễn',
  'Lưỡng lự & Động lượng'
];

const CANDLESTICK_PATTERNS = [
  // ==================== NHÓM 1: ĐẢO CHIỀU 1 NẾN (8 MẪU HÌNH) ====================
  {
    name: '1. Nến Búa', english: 'Hammer', group: 'Đảo chiều 1 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 64, h: 58, l: 92, c: 59 }],
    psychology: 'Giá bị bán tháo mạnh trong phiên nhưng bên mua nhập cuộc quyết liệt đẩy giá đóng cửa lên sát đỉnh. Thân nhỏ ở trên, bóng dưới dài gấp ít nhất 2 lần thân.',
    context: 'Xuất hiện cuối xu hướng giảm, đặc biệt mạnh khi bóng nến “quét” xuống dưới vùng hỗ trợ rồi rút chân đóng cửa phía trên.',
    tradeIdea: 'Chờ giá vượt đỉnh nến búa để vào lệnh; dừng lỗ đặt dưới đáy bóng nến, mục tiêu R:R tối thiểu 1:2.'
  },
  {
    name: '2. Nến Búa Ngược', english: 'Inverted Hammer', group: 'Đảo chiều 1 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 84, h: 46, l: 88, c: 78 }],
    psychology: 'Bên mua thử đẩy giá lên mạnh trong phiên; dù bị bên bán ép lại nhưng giá vẫn đóng cửa cao hơn mở cửa. Bóng trên dài, thân nhỏ ở đáy.',
    context: 'Xuất hiện sau nhịp giảm kéo dài tại vùng hỗ trợ, báo hiệu bên mua bắt đầu thăm dò phản công.',
    tradeIdea: 'Bắt buộc chờ nến tiếp theo đóng cửa cao hơn đỉnh búa ngược để xác nhận; dừng lỗ dưới đáy nến.'
  },
  {
    name: '3. Nến Người Treo Cổ', english: 'Hanging Man', group: 'Đảo chiều 1 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 24, h: 20, l: 58, c: 30 }],
    psychology: 'Hình dáng giống hệt nến búa nhưng xuất hiện sau xu hướng tăng. Bóng dưới dài cảnh báo áp lực bán chốt lời bất ngờ xuất hiện mạnh.',
    context: 'Hình thành gần vùng kháng cự sau đà tăng kéo dài, cảnh báo phe mua đang cạn dần động lượng.',
    tradeIdea: 'Chờ giá phá xuống dưới đáy nến người treo cổ mới bán/chốt lời; dừng lỗ đặt trên đỉnh cây nến.'
  },
  {
    name: '4. Nến Sao Băng', english: 'Shooting Star', group: 'Đảo chiều 1 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 42, h: 12, l: 48, c: 47 }],
    psychology: 'Bên mua cố đẩy giá bứt phá lên cao nhưng bị bên bán dập tắt hoàn toàn, ép giá đóng cửa sát đáy phiên. Bóng trên dài gấp đôi thân nhỏ phía dưới.',
    context: 'Xuất hiện tại vùng kháng cự mạnh hoặc ở đỉnh một cú phá vỡ giả (false breakout).',
    tradeIdea: 'Vào lệnh bán khi giá phá xuống dưới đáy nến sao băng; dừng lỗ đặt phía trên đỉnh bóng nến.'
  },
  {
    name: '5. Doji Chuồn Chuồn', english: 'Dragonfly Doji', group: 'Đảo chiều 1 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 58, h: 58, l: 92, c: 58 }],
    psychology: 'Giá mở cửa, cao nhất và đóng cửa trùng nhau ở đỉnh phiên sau khi bị đạp sâu xuống đáy. Thể hiện sự từ chối giảm giá cực đoan.',
    context: 'Có giá trị cao nhất ở đáy xu hướng giảm hoặc chạm vùng hỗ trợ dài hạn.',
    tradeIdea: 'Đợi nến tăng kế tiếp đóng cửa trên đỉnh Doji để xác nhận lực cầu; dừng lỗ dưới đáy bóng nến.'
  },
  {
    name: '6. Doji Bia Mộ', english: 'Gravestone Doji', group: 'Đảo chiều 1 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 46, h: 12, l: 46, c: 46 }],
    psychology: 'Bên mua đẩy giá tăng vọt trong phiên nhưng bên bán xóa sạch toàn bộ nhịp tăng trước giờ đóng cửa, đưa giá về đúng mức mở cửa tại đáy.',
    context: 'Thường xuất hiện gần đỉnh thị trường hoặc vùng kháng cự cứng sau một nhịp tăng nóng.',
    tradeIdea: 'Chờ nến giảm tiếp theo phá đáy Doji bia mộ để xác nhận đảo chiều; dừng lỗ trên đỉnh bóng nến.'
  },
  {
    name: '7. Nến Thắt Lưng Tăng', english: 'Bullish Belt Hold', group: 'Đảo chiều 1 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 88, h: 48, l: 88, c: 52 }],
    psychology: 'Nến mở cửa tạo khoảng trống giảm (gap down) tại mức thấp nhất phiên, sau đó tăng một mạch suốt phiên và đóng cửa gần đỉnh, không có bóng dưới.',
    context: 'Xuất hiện sau xu hướng giảm, cho thấy tâm lý hoảng loạn đầu phiên bị hấp thụ hoàn toàn bởi lực cầu lớn.',
    tradeIdea: 'Mua khi giá tiếp tục duy trì trên nửa trên của thân nến; dừng lỗ đặt dưới đáy nến thắt lưng.'
  },
  {
    name: '8. Nến Thắt Lưng Giảm', english: 'Bearish Belt Hold', group: 'Đảo chiều 1 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 16, h: 16, l: 56, c: 52 }],
    psychology: 'Mở cửa nhảy vọt lên mức cao nhất phiên (gap up) nhưng lập tức bị xả hàng suốt phiên và đóng cửa sát đáy, không có bóng trên.',
    context: 'Xuất hiện ở đỉnh sóng tăng, thường là dấu hiệu phân phối (bull trap) của dòng tiền lớn.',
    tradeIdea: 'Bán/chốt lời khi giá phá đáy nến; dừng lỗ đặt trên đỉnh mức mở cửa của nến.'
  },

  // ==================== NHÓM 2: ĐẢO CHIỀU 2 NẾN (12 MẪU HÌNH) ====================
  {
    name: '9. Nhấn Chìm Tăng', english: 'Bullish Engulfing', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 66, h: 62, l: 84, c: 80 }, { o: 84, h: 48, l: 88, c: 52 }],
    psychology: 'Nến đầu là nến giảm nhỏ; nến thứ hai là nến tăng thân lớn bao trùm toàn bộ thân nến trước đó, phe mua giành lại quyền kiểm soát hoàn toàn.',
    context: 'Xuất hiện ở đáy xu hướng giảm hoặc vùng hỗ trợ quan trọng kèm khối lượng giao dịch tăng vọt.',
    tradeIdea: 'Mua khi giá vượt đỉnh nến nhấn chìm (hoặc hồi về 50% thân nến); dừng lỗ dưới đáy cụm 2 nến.'
  },
  {
    name: '10. Nhấn Chìm Giảm', english: 'Bearish Engulfing', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 38, h: 20, l: 42, c: 24 }, { o: 20, h: 16, l: 58, c: 54 }],
    psychology: 'Sau một nến tăng nhỏ, nến giảm thứ hai mở cửa cao hơn nhưng bị bán tháo mạnh, đóng cửa thấp hơn đáy nến trước và nuốt trọn thân nến tăng.',
    context: 'Hình thành tại đỉnh xu hướng tăng hoặc vùng kháng cự mạnh, cảnh báo sự đảo chiều tâm lý đột ngột.',
    tradeIdea: 'Bán/chốt lời khi giá phá đáy nến nhấn chìm giảm; dừng lỗ đặt trên đỉnh cao nhất của cụm nến.'
  },
  {
    name: '11. Nến Xuyên Thấu', english: 'Piercing Line', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 54, h: 50, l: 84, c: 80 }, { o: 88, h: 60, l: 92, c: 63 }],
    psychology: 'Nến thứ hai mở cửa tạo khoảng trống giảm (gap down) nhưng lực cầu mạnh kéo giá đóng cửa vượt lên trên 50% thân nến giảm thứ nhất.',
    context: 'Xuất hiện ở cuối đà giảm, báo hiệu bên bán không còn đủ sức duy trì áp lực giảm giá sau khi mở cửa.',
    tradeIdea: 'Chờ giá vượt đỉnh nến thứ hai để xác nhận; dừng lỗ đặt dưới đáy thấp nhất của nến thứ hai.'
  },
  {
    name: '12. Mây Đen Che Phủ', english: 'Dark Cloud Cover', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 48, h: 18, l: 52, c: 22 }, { o: 14, h: 10, l: 42, c: 39 }],
    psychology: 'Nến thứ hai mở cửa hưng phấn vượt đỉnh nến tăng trước đó nhưng nhanh chóng bị bán ngược xuống, đóng cửa sâu dưới mức 50% thân nến đầu.',
    context: 'Thường gặp ở vùng kháng cự hoặc cuối sóng tăng, cho thấy phe mua bị mắc kẹt ở vùng giá cao.',
    tradeIdea: 'Xác nhận khi nến thứ ba giảm tiếp phá đáy nến mây đen; dừng lỗ đặt trên đỉnh nến thứ hai.'
  },
  {
    name: '13. Harami Tăng', english: 'Bullish Harami', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 52, h: 48, l: 90, c: 86 }, { o: 76, h: 62, l: 80, c: 66 }],
    psychology: 'Một nến giảm thân dài theo sau là một nến tăng nhỏ nằm lọt thỏm bên trong thân nến trước (giống hình ảnh người mẹ mang thai). Đà giảm đột ngột chững lại.',
    context: 'Xuất hiện sau chuỗi giảm mạnh, báo hiệu áp lực bán đã cạn kiệt và thị trường sắp chuyển pha.',
    tradeIdea: 'Đợi nến thứ ba đóng cửa vượt đỉnh nến mẹ (nến 1) để vào lệnh an toàn; dừng lỗ dưới đáy nến 1.'
  },
  {
    name: '14. Harami Giảm', english: 'Bearish Harami', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 50, h: 12, l: 54, c: 16 }, { o: 26, h: 22, l: 40, c: 36 }],
    psychology: 'Sau một nến tăng dài hưng phấn, xuất hiện một nến giảm nhỏ nằm gọn trong phạm vi thân nến tăng trước đó, cho thấy phe mua không thể đẩy giá cao hơn.',
    context: 'Hình thành ở đỉnh xu hướng tăng hoặc vùng kháng cự, cảnh báo đà tăng đã hụt hơi.',
    tradeIdea: 'Chờ giá phá xuống dưới đáy nến mẹ (nến 1) để xác nhận đảo chiều giảm; dừng lỗ trên đỉnh nến 1.'
  },
  {
    name: '15. Harami Chữ Thập Tăng', english: 'Bullish Harami Cross', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng mạnh',
    trend: 'down', level: 'support',
    candles: [{ o: 52, h: 48, l: 90, c: 86 }, { o: 70, h: 60, l: 80, c: 70 }],
    psychology: 'Biến thể mạnh hơn của Harami Tăng: nến thứ hai là một cây nến Doji nằm gọn bên trong thân nến giảm dài trước đó, thể hiện sự đảo chiều tâm lý sắc nét.',
    context: 'Xuất hiện ở đáy xu hướng giảm tại vùng hỗ trợ cứng.',
    tradeIdea: 'Vào lệnh khi giá phá lên trên đỉnh cụm nến; dừng lỗ đặt dưới đáy của nến giảm đầu tiên.'
  },
  {
    name: '16. Harami Chữ Thập Giảm', english: 'Bearish Harami Cross', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm mạnh',
    trend: 'up', level: 'resistance',
    candles: [{ o: 50, h: 12, l: 54, c: 16 }, { o: 32, h: 22, l: 42, c: 32 }],
    psychology: 'Nến thứ hai là nến Doji nằm lọt trong thân nến tăng mạnh trước đó, cho thấy sự lưỡng lự cực độ ngay tại đỉnh sóng tăng.',
    context: 'Xuất hiện ở vùng kháng cự mạnh sau một nhịp tăng kéo dài.',
    tradeIdea: 'Bán/chốt lời khi giá phá đáy nến tăng đầu tiên; dừng lỗ đặt trên đỉnh nến đầu tiên.'
  },
  {
    name: '17. Đáy Nhíp', english: 'Tweezer Bottoms', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 60, h: 56, l: 88, c: 84 }, { o: 84, h: 58, l: 88, c: 62 }],
    psychology: 'Hai cây nến liên tiếp có mức giá thấp nhất bằng nhau (nến đầu giảm, nến sau tăng), chứng tỏ vùng hỗ trợ đã chặn đứng đà giảm hai lần liên tiếp.',
    context: 'Hình thành tại đáy xu hướng giảm hoặc vùng hỗ trợ kỹ thuật cứng (đáy cũ, đường MA lớn).',
    tradeIdea: 'Vào lệnh khi giá phá vỡ đỉnh của cụm nến đáy nhíp; dừng lỗ đặt ngay dưới vùng đáy chung của 2 nến.'
  },
  {
    name: '18. Đỉnh Nhíp', english: 'Tweezer Tops', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 44, h: 14, l: 48, c: 18 }, { o: 18, h: 14, l: 46, c: 42 }],
    psychology: 'Hai cây nến liên tiếp chạm cùng một mức giá cao nhất nhưng đều bị từ chối (nến đầu tăng, nến sau giảm), tạo thành vùng kháng cự ngắn hạn rõ nét.',
    context: 'Xuất hiện sau một nhịp tăng giá khi phe mua hai lần thất bại trong việc chinh phục đỉnh mới.',
    tradeIdea: 'Mở vị thế bán/hạ tỷ trọng khi giá thủng đáy của cụm nến đỉnh nhíp; dừng lỗ trên đỉnh chung của 2 nến.'
  },
  {
    name: '19. Nến Đẩy Tăng', english: 'Bullish Kicker', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng cực mạnh',
    trend: 'down', level: null,
    candles: [{ o: 64, h: 60, l: 88, c: 84 }, { o: 58, h: 28, l: 60, c: 32 }],
    psychology: 'Một trong những tín hiệu đảo chiều mạnh nhất: sau nến giảm, nến thứ hai mở cửa nhảy vọt (gap up) vượt hẳn đỉnh nến trước và tiếp tục tăng mạnh.',
    context: 'Thường xuất hiện khi có tin tức cơ bản đột biến tích cực làm thay đổi hoàn toàn định giá của thị trường.',
    tradeIdea: 'Có thể vào lệnh ngay khi nến tăng thứ hai đóng cửa hoặc canh nhịp lấp nhẹ khoảng trống; dừng lỗ dưới đáy nến tăng.'
  },
  {
    name: '20. Nến Đẩy Giảm', english: 'Bearish Kicker', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm cực mạnh',
    trend: 'up', level: null,
    candles: [{ o: 40, h: 14, l: 44, c: 18 }, { o: 48, h: 46, l: 78, c: 74 }],
    psychology: 'Sau một nến tăng, nến thứ hai bất ngờ mở cửa tạo khoảng trống giảm sâu (gap down) dưới đáy nến trước và lao dốc không phanh.',
    context: 'Thường đi kèm tin xấu bất ngờ khiến toàn bộ phe mua trước đó rơi vào trạng thái thua lỗ tức thì.',
    tradeIdea: 'Thoát vị thế mua ngay lập tức khi thấy mẫu hình hoàn tất; dừng lỗ đặt trên đỉnh nến giảm thứ hai.'
  },

  // ==================== NHÓM 3: ĐẢO CHIỀU 3 NẾN (12 MẪU HÌNH) ====================
  {
    name: '21. Sao Mai', english: 'Morning Star', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng mạnh',
    trend: 'down', level: 'support',
    candles: [{ o: 52, h: 48, l: 82, c: 78 }, { o: 84, h: 80, l: 92, c: 87 }, { o: 80, h: 52, l: 84, c: 56 }],
    psychology: 'Gồm 3 nến: nến giảm mạnh, tiếp theo là nến thân nhỏ (do dự) ở đáy, và kết thúc bằng nến tăng mạnh đóng cửa sâu vào thân nến thứ nhất.',
    context: 'Mẫu hình đảo chiều 3 nến kinh điển ở đáy xu hướng giảm, thể hiện quá trình chuyển giao quyền lực từ phe bán sang phe mua.',
    tradeIdea: 'Vào lệnh sau khi nến thứ ba đóng cửa hoàn tất mẫu hình; dừng lỗ đặt dưới đáy của nến ngôi sao ở giữa.'
  },
  {
    name: '22. Sao Hôm', english: 'Evening Star', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm mạnh',
    trend: 'up', level: 'resistance',
    candles: [{ o: 48, h: 18, l: 52, c: 22 }, { o: 16, h: 10, l: 22, c: 13 }, { o: 20, h: 16, l: 48, c: 44 }],
    psychology: 'Đối lập với Sao Mai: sau một nến tăng mạnh là một nến thân nhỏ chững lại ở đỉnh, rồi một nến giảm lớn dập tắt hoàn toàn đà tăng trước đó.',
    context: 'Xuất hiện ở đỉnh sóng tăng hoặc vùng kháng cự lớn, báo hiệu sự kết thúc của xu hướng tăng.',
    tradeIdea: 'Chốt lời hoặc bán khi nến thứ ba đóng cửa; dừng lỗ đặt phía trên đỉnh của nến ngôi sao ở giữa.'
  },
  {
    name: '23. Sao Mai Doji', english: 'Morning Doji Star', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng mạnh',
    trend: 'down', level: 'support',
    candles: [{ o: 52, h: 48, l: 82, c: 78 }, { o: 86, h: 80, l: 93, c: 86 }, { o: 80, h: 50, l: 84, c: 54 }],
    psychology: 'Giống Sao Mai nhưng nến ở giữa là một cây nến Doji tạo khoảng trống giảm, nhấn mạnh sự cân bằng tuyệt đối trước khi phe mua bùng nổ ở nến thứ ba.',
    context: 'Độ tin cậy cao hơn Sao Mai thường khi xuất hiện tại vùng hỗ trợ mạnh.',
    tradeIdea: 'Mua khi nến thứ ba đóng cửa vượt 50% thân nến đầu; dừng lỗ đặt dưới đáy bóng nến Doji.'
  },
  {
    name: '24. Sao Hôm Doji', english: 'Evening Doji Star', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm mạnh',
    trend: 'up', level: 'resistance',
    candles: [{ o: 48, h: 18, l: 52, c: 22 }, { o: 14, h: 8, l: 20, c: 14 }, { o: 20, h: 16, l: 48, c: 44 }],
    psychology: 'Nến ở giữa là nến Doji nhảy gap lên đỉnh rồi chững lại, sau đó nến thứ ba giảm mạnh xác nhận phe bán đã chiếm quyền kiểm soát.',
    context: 'Tín hiệu tạo đỉnh rất tin cậy tại các vùng kháng cự khung ngày hoặc khung tuần.',
    tradeIdea: 'Bán/chốt lời ngay khi nến thứ ba đóng cửa; dừng lỗ đặt trên đỉnh bóng nến Doji.'
  },
  {
    name: '25. Ba Chàng Lính Trắng', english: 'Three White Soldiers', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng bền vững',
    trend: 'down', level: null,
    candles: [{ o: 88, h: 66, l: 92, c: 70 }, { o: 72, h: 48, l: 76, c: 52 }, { o: 54, h: 28, l: 58, c: 32 }],
    psychology: 'Ba cây nến tăng thân dài liên tiếp, mỗi cây mở cửa trong thân nến trước và đóng cửa gần mức cao nhất phiên với bóng trên rất ngắn.',
    context: 'Xuất hiện sau giai đoạn giảm giá hoặc tích lũy đi ngang, xác nhận dòng tiền lớn nhập cuộc quyết liệt.',
    tradeIdea: 'Canh nhịp điều chỉnh nhỏ sau nến thứ ba để vào lệnh (tránh mua đuổi nếu đã tăng quá nóng); dừng lỗ dưới đáy nến đầu.'
  },
  {
    name: '26. Ba Con Quạ Đen', english: 'Three Black Crows', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm mạnh',
    trend: 'up', level: null,
    candles: [{ o: 14, h: 10, l: 36, c: 32 }, { o: 30, h: 26, l: 56, c: 52 }, { o: 50, h: 46, l: 78, c: 74 }],
    psychology: 'Ba cây nến giảm thân dài liên tiếp đóng cửa sát đáy phiên, cho thấy áp lực bán tháo áp đảo hoàn toàn qua 3 phiên liên tục.',
    context: 'Hình thành ở vùng đỉnh sau nhịp tăng dài, cảnh báo đợt điều chỉnh sâu hoặc xu hướng giảm mới.',
    tradeIdea: 'Ưu tiên thoát vị thế mua khi thấy nến thứ hai/thứ ba xác nhận; dừng lỗ đặt trên đỉnh nến đầu tiên.'
  },
  {
    name: '27. Ba Nến Trong Tăng', english: 'Three Inside Up', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 54, h: 50, l: 90, c: 86 }, { o: 80, h: 66, l: 84, c: 70 }, { o: 68, h: 42, l: 72, c: 46 }],
    psychology: 'Là mẫu hình Harami Tăng (2 nến đầu) được xác nhận bằng một nến tăng thứ ba đóng cửa vượt hẳn lên trên đỉnh của cây nến giảm đầu tiên.',
    context: 'Giúp khắc phục nhược điểm thiếu xác nhận của Harami, rất hiệu quả ở đáy hỗ trợ.',
    tradeIdea: 'Vào lệnh ngay khi nến thứ ba đóng cửa phá đỉnh nến 1; dừng lỗ đặt dưới đáy nến 1.'
  },
  {
    name: '28. Ba Nến Trong Giảm', english: 'Three Inside Down', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 48, h: 12, l: 52, c: 16 }, { o: 22, h: 18, l: 36, c: 32 }, { o: 34, h: 30, l: 60, c: 56 }],
    psychology: 'Là mẫu hình Harami Giảm (2 nến đầu) kèm theo nến giảm thứ ba đóng cửa thủng xuống dưới đáy của cây nến tăng đầu tiên.',
    context: 'Xác nhận rõ ràng sự đảo chiều giảm tại vùng kháng cự.',
    tradeIdea: 'Bán/chốt lời khi nến thứ ba đóng cửa phá đáy nến 1; dừng lỗ đặt trên đỉnh nến 1.'
  },
  {
    name: '29. Ba Nến Ngoài Tăng', english: 'Three Outside Up', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 68, h: 64, l: 86, c: 82 }, { o: 86, h: 54, l: 90, c: 58 }, { o: 56, h: 36, l: 60, c: 40 }],
    psychology: 'Gồm cụm Nhấn Chìm Tăng (2 nến đầu) và được củng cố bởi nến tăng thứ ba tiếp tục đóng cửa cao hơn đỉnh nến nhấn chìm.',
    context: 'Tín hiệu xác nhận kép cho thấy lực cầu áp đảo bền vững ở đáy xu hướng.',
    tradeIdea: 'Mua sau khi nến thứ ba đóng cửa; dừng lỗ đặt dưới đáy của nến thứ hai.'
  },
  {
    name: '30. Ba Nến Ngoài Giảm', english: 'Three Outside Down', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 34, h: 16, l: 38, c: 20 }, { o: 16, h: 12, l: 48, c: 44 }, { o: 46, h: 42, l: 66, c: 62 }],
    psychology: 'Gồm cụm Nhấn Chìm Giảm (2 nến đầu) kèm theo nến giảm thứ ba tiếp tục đẩy giá đóng cửa thấp hơn đáy nến nhấn chìm.',
    context: 'Xác nhận áp lực phân phối mạnh ở vùng đỉnh.',
    tradeIdea: 'Thoát lệnh mua hoặc mở vị thế bán khi nến thứ ba hoàn tất; dừng lỗ trên đỉnh nến thứ hai.'
  },
  {
    name: '31. Em Bé Bị Bỏ Rơi Tăng', english: 'Bullish Abandoned Baby', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng hiếm gặp',
    trend: 'down', level: 'support',
    candles: [{ o: 50, h: 46, l: 78, c: 74 }, { o: 88, h: 84, l: 94, c: 88 }, { o: 74, h: 46, l: 78, c: 50 }],
    psychology: 'Nến Doji ở giữa tạo khoảng trống (gap) tách biệt hoàn toàn khỏi bóng nến giảm thứ nhất và bóng nến tăng thứ ba, tạo thành một “hòn đảo” cô lập ở đáy.',
    context: 'Rất hiếm gặp trên thị trường cổ phiếu nhưng có độ chính xác đảo chiều cực cao.',
    tradeIdea: 'Mua ngay khi nến thứ ba đóng cửa lấp khoảng trống đi lên; dừng lỗ đặt dưới đáy nến Doji cô lập.'
  },
  {
    name: '32. Em Bé Bị Bỏ Rơi Giảm', english: 'Bearish Abandoned Baby', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm hiếm gặp',
    trend: 'up', level: 'resistance',
    candles: [{ o: 52, h: 24, l: 56, c: 28 }, { o: 12, h: 6, l: 16, c: 12 }, { o: 28, h: 24, l: 56, c: 52 }],
    psychology: 'Nến Doji ở đỉnh nhảy gap tách rời hoàn toàn khỏi hai cây nến hai bên, cho thấy những người mua đuổi ở đỉnh bị cô lập hoàn toàn.',
    context: 'Tín hiệu đảo chiều giảm cực mạnh ở đỉnh sóng tăng.',
    tradeIdea: 'Bán dứt khoát khi nến giảm thứ ba đóng cửa; dừng lỗ đặt trên đỉnh nến Doji ở giữa.'
  },

  // ==================== NHÓM 4: MẪU HÌNH TIẾP DIỄN (8 MẪU HÌNH) ====================
  {
    name: '33. Ba Phương Pháp Tăng Giá', english: 'Rising Three Methods', group: 'Mô hình Tiếp diễn', signal: 'bullish', signalLabel: 'Tiếp diễn tăng',
    trend: 'up', level: null,
    candles: [
      { o: 84, h: 36, l: 88, c: 40 },
      { o: 44, h: 40, l: 58, c: 54 },
      { o: 52, h: 48, l: 68, c: 64 },
      { o: 62, h: 58, l: 76, c: 72 },
      { o: 68, h: 16, l: 72, c: 20 }
    ],
    psychology: 'Một nến tăng dài, theo sau là 3 nến giảm thân nhỏ nằm gọn trong phạm vi nến đầu (chốt lời nhẹ, thanh khoản thấp), và kết thúc bằng nến tăng mạnh vượt đỉnh cũ.',
    context: 'Xuất hiện giữa một xu hướng tăng rõ ràng, là nhịp nghỉ lành mạnh trước khi cổ phiếu bước vào sóng tăng kế tiếp.',
    tradeIdea: 'Mua khi nến thứ năm đóng cửa bứt phá qua đỉnh nến thứ nhất; dừng lỗ đặt dưới đáy của cụm nến điều chỉnh.'
  },
  {
    name: '34. Ba Phương Pháp Giảm Giá', english: 'Falling Three Methods', group: 'Mô hình Tiếp diễn', signal: 'bearish', signalLabel: 'Tiếp diễn giảm',
    trend: 'down', level: null,
    candles: [
      { o: 18, h: 14, l: 66, c: 62 },
      { o: 58, h: 44, l: 62, c: 48 },
      { o: 50, h: 34, l: 54, c: 38 },
      { o: 40, h: 24, l: 44, c: 28 },
      { o: 32, h: 28, l: 86, c: 82 }
    ],
    psychology: 'Một nến giảm mạnh, theo sau là 3 nến hồi phục nhỏ nằm gọn trong thân nến đầu (bắt đáy yếu ớt), rồi một nến giảm dài phá đáy tiếp tục xu hướng giảm.',
    context: 'Xuất hiện giữa xu hướng giảm, bẫy những nhà đầu tư bắt đáy sớm.',
    tradeIdea: 'Bán khi nến thứ năm phá thủng đáy nến thứ nhất; dừng lỗ đặt trên đỉnh của cụm 3 nến hồi.'
  },
  {
    name: '35. Khoảng Trống Tăng Tasuki', english: 'Upside Tasuki Gap', group: 'Mô hình Tiếp diễn', signal: 'bullish', signalLabel: 'Tiếp diễn tăng',
    trend: 'up', level: null,
    candles: [{ o: 84, h: 58, l: 88, c: 62 }, { o: 48, h: 24, l: 52, c: 28 }, { o: 32, h: 28, l: 54, c: 50 }],
    psychology: 'Hai nến tăng tạo khoảng trống tăng (gap up) ở giữa, nến thứ ba là nến giảm điều chỉnh nhưng đóng cửa vẫn giữ được phía trên hoặc chưa lấp hết gap.',
    context: 'Cho thấy khoảng trống tăng giá đóng vai trò là vùng hỗ trợ động vững chắc trong xu hướng tăng.',
    tradeIdea: 'Canh mua khi giá bật tăng trở lại từ vùng gap; dừng lỗ đặt ngay dưới đáy của nến thứ nhất (dưới vùng gap).'
  },
  {
    name: '36. Khoảng Trống Giảm Tasuki', english: 'Downside Tasuki Gap', group: 'Mô hình Tiếp diễn', signal: 'bearish', signalLabel: 'Tiếp diễn giảm',
    trend: 'down', level: null,
    candles: [{ o: 16, h: 12, l: 42, c: 38 }, { o: 52, h: 48, l: 76, c: 72 }, { o: 68, h: 46, l: 72, c: 50 }],
    psychology: 'Hai nến giảm tạo khoảng trống giảm (gap down), nến thứ ba hồi lên nhưng không thể lấp đầy khoảng trống giảm trước đó.',
    context: 'Vùng gap giảm trở thành kháng cự chặn đứng nỗ lực hồi phục của phe mua.',
    tradeIdea: 'Bán/hạ tỷ trọng khi giá thất bại trong việc lấp gap; dừng lỗ đặt trên đỉnh nến giảm đầu tiên.'
  },
  {
    name: '37. Nến Giữ Nhịp Tăng', english: 'Bullish Mat Hold', group: 'Mô hình Tiếp diễn', signal: 'bullish', signalLabel: 'Tiếp diễn tăng mạnh',
    trend: 'up', level: null,
    candles: [
      { o: 86, h: 44, l: 90, c: 48 },
      { o: 40, h: 36, l: 54, c: 50 },
      { o: 48, h: 44, l: 62, c: 58 },
      { o: 56, h: 52, l: 70, c: 66 },
      { o: 62, h: 14, l: 66, c: 18 }
    ],
    psychology: 'Tương tự Ba Phương Pháp Tăng Giá nhưng nến thứ hai mở cửa nhảy gap lên cao hơn đỉnh nến đầu rồi mới điều chỉnh nhẹ 3 phiên, chứng tỏ lực cầu mạnh hơn hẳn.',
    context: 'Mô hình tiếp diễn tăng có xác suất thành công rất cao trong các sóng tăng mạnh.',
    tradeIdea: 'Mua khi nến thứ năm vượt đỉnh của toàn bộ cụm nến; dừng lỗ đặt dưới đáy nến điều chỉnh thấp nhất.'
  },
  {
    name: '38. Nến Giữ Nhịp Giảm', english: 'Bearish Mat Hold', group: 'Mô hình Tiếp diễn', signal: 'bearish', signalLabel: 'Tiếp diễn giảm mạnh',
    trend: 'down', level: null,
    candles: [
      { o: 16, h: 12, l: 56, c: 52 },
      { o: 60, h: 46, l: 64, c: 50 },
      { o: 52, h: 38, l: 56, c: 42 },
      { o: 44, h: 30, l: 48, c: 34 },
      { o: 38, h: 34, l: 88, c: 84 }
    ],
    psychology: 'Sau nến giảm mạnh, giá mở cửa gap down rồi hồi nhẹ 3 phiên trước khi bị bán tháo tiếp thủng đáy cũ.',
    context: 'Xác nhận xu hướng giảm vẫn đang chi phối hoàn toàn thị trường.',
    tradeIdea: 'Bán khi nến thứ năm phá đáy cụm nến; dừng lỗ đặt trên đỉnh nhịp hồi 3 nến.'
  },
  {
    name: '39. Đường Tách Nhau Tăng', english: 'Bullish Separating Lines', group: 'Mô hình Tiếp diễn', signal: 'bullish', signalLabel: 'Tiếp diễn tăng',
    trend: 'up', level: null,
    candles: [{ o: 46, h: 42, l: 74, c: 70 }, { o: 46, h: 16, l: 48, c: 20 }],
    psychology: 'Trong xu hướng tăng xuất hiện một nến giảm điều chỉnh, nhưng phiên hôm sau giá mở cửa nhảy vọt bằng đúng mức mở cửa của nến giảm trước đó và tăng mạnh.',
    context: 'Cho thấy phiên giảm trước đó chỉ là nhịp rũ bỏ nhất thời, phe mua lập tức lấy lại vị thế.',
    tradeIdea: 'Mua khi nến tăng thứ hai đóng cửa vượt đỉnh nến giảm; dừng lỗ đặt dưới đáy nến giảm đầu tiên.'
  },
  {
    name: '40. Đường Tách Nhau Giảm', english: 'Bearish Separating Lines', group: 'Mô hình Tiếp diễn', signal: 'bearish', signalLabel: 'Tiếp diễn giảm',
    trend: 'down', level: null,
    candles: [{ o: 54, h: 26, l: 58, c: 30 }, { o: 54, h: 52, l: 84, c: 80 }],
    psychology: 'Trong xu hướng giảm xuất hiện nến hồi tăng, nhưng phiên kế tiếp mở cửa giảm về đúng giá mở cửa của nến tăng trước đó và tiếp tục lao dốc.',
    context: 'Xác nhận nhịp hồi kỹ thuật đã thất bại và xu hướng giảm tiếp diễn.',
    tradeIdea: 'Bán/thoát hàng khi nến giảm thứ hai đóng cửa; dừng lỗ đặt trên đỉnh nến tăng trước đó.'
  },

  // ==================== NHÓM 5: LƯỠNG LỰ & ĐỘNG LƯỢNG (4 MÔ HÌNH) ====================
  {
    name: '41. Doji Tiêu Chuẩn', english: 'Standard Doji', group: 'Lưỡng lự & Động lượng', signal: 'neutral', signalLabel: 'Cân bằng cung cầu',
    trend: 'flat', level: null,
    candles: [{ o: 50, h: 22, l: 78, c: 50 }],
    psychology: 'Giá mở cửa và đóng cửa bằng nhau, tạo hình chữ thập. Phản ánh sự cân bằng tuyệt đối giữa lực mua và lực bán trong phiên.',
    context: 'Nếu xuất hiện giữa vùng đi ngang thì là nhiễu; nếu xuất hiện sau chuỗi nến tăng/giảm mạnh thì cảnh báo sắp có biến động lớn.',
    tradeIdea: 'Không giao dịch đơn lẻ theo Doji; dùng để siết dừng lỗ và chờ cây nến xác nhận tiếp theo.'
  },
  {
    name: '42. Doji Chân Dài', english: 'Long-Legged Doji', group: 'Lưỡng lự & Động lượng', signal: 'neutral', signalLabel: 'Biến động & Do dự cao',
    trend: 'flat', level: null,
    candles: [{ o: 50, h: 10, l: 90, c: 50 }],
    psychology: 'Giá mở cửa và đóng cửa bằng nhau nhưng bóng trên và bóng dưới đều rất dài. Thị trường giằng co dữ dội cả hai chiều nhưng cuối cùng không bên nào thắng.',
    context: 'Thường xuất hiện trước hoặc sau các tin tức vĩ mô quan trọng, đánh dấu bước ngoặt tâm lý thị trường.',
    tradeIdea: 'Chờ giá phá vỡ hẳn khỏi đỉnh hoặc đáy của bóng nến Doji chân dài rồi mới giao dịch theo hướng phá vỡ.'
  },
  {
    name: '43. Nến Con Xoay', english: 'Spinning Top', group: 'Lưỡng lự & Động lượng', signal: 'neutral', signalLabel: 'Thị trường lưỡng lự',
    trend: 'flat', level: null,
    candles: [{ o: 54, h: 18, l: 82, c: 46 }],
    psychology: 'Thân nến rất nhỏ nằm ở giữa, bóng trên và bóng dưới đều dài. Cả phe mua lẫn phe bán đều cố đẩy giá đi xa nhưng không giữ được lợi thế.',
    context: 'Thường xuất hiện trong vùng tích lũy hoặc báo hiệu xu hướng hiện tại đang tạm nghỉ lấy đà.',
    tradeIdea: 'Kiên nhẫn đứng ngoài quan sát cho đến khi xuất hiện nến thân lớn phá vỡ vùng giằng co.'
  },
  {
    name: '44. Nến Cường Lực (Tăng & Giảm)', english: 'Bullish & Bearish Marubozu', group: 'Lưỡng lự & Động lượng', signal: 'bullish', signalLabel: 'Động lượng cực mạnh',
    trend: 'flat', level: null,
    candles: [{ o: 84, h: 84, l: 16, c: 16 }, { o: 16, h: 16, l: 84, c: 84 }],
    psychology: 'Thân nến cực dài và hầu như không có bóng nến trên/dưới. Nến xanh cho thấy bên mua kiểm soát từ lúc mở cửa đến đóng cửa; nến đỏ cho thấy bên bán áp đảo tuyệt đối.',
    context: 'Thường xuất hiện khi phá vỡ (breakout) kháng cự/hỗ trợ quan trọng kèm thanh khoản lớn.',
    tradeIdea: 'Giao dịch thuận chiều nến Marubozu (đặc biệt khi giá hồi nhẹ về vùng 1/3 thân nến); dừng lỗ đặt dưới đáy (hoặc trên đỉnh) cây nến.'
  }
];
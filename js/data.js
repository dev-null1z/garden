/* ==========================================================================
   Fresh Garden — Dữ liệu bài viết, danh mục và cấu hình media
   Bạn có thể chỉnh sửa nội dung hoặc gắn link video trực tiếp tại đây.
   ========================================================================== */

// Nếu có link video YouTube (dạng embed) hoặc file MP4 (ví dụ: "./video/khong-gian.mp4"),
// điền vào SPACE_VIDEO_URL dưới đây:
const SPACE_VIDEO_URL = "./videos/khong-gian.mp4";

const CATEGORY_META = {
  rebrand: { label: "Tái định vị" },
  space: { label: "Không gian" },
  product: { label: "Sản phẩm" },
  story: { label: "Câu chuyện" }
};

const HOME_STORY_DATA = {
  title: "Fresh Garden Tái Định Vị Thương Hiệu: Bước Chuyển Mình Từ Cổ Điển Đến Hiện Đại",
  intros: [
    "Sau hơn 15 năm gắn liền với hình ảnh tiệm bánh tươi truyền thống, Fresh Garden tái định vị thương hiệu với màn “lột xác” toàn diện về logo và hệ thống nhận diện. Không đơn thuần là sự thay đổi về mặt thị giác, đợt đổi mới này phản ánh chiến lược dài hạn nhằm thích ứng với thị hiếu khách hàng trẻ và khẳng định vị thế vững chắc trên thị trường F&B Việt Nam."
  ],
  chapters: [
    {
      title: "1.1. Khởi nguồn với cam kết “Bánh tươi mỗi ngày”",
      paragraphs: [
        "Trước khi bước vào giai đoạn chuyển mình mạnh mẽ, Fresh Garden đã xây dựng được nền tảng vững chắc suốt hơn một thập kỷ qua.",
        "Fresh Garden chính thức ra đời vào tháng 12/2010, trực thuộc Công ty TNHH PHD. Trong bối cảnh thị trường bánh lúc bấy giờ chủ yếu là các cửa hàng nhỏ lẻ hoặc bánh công nghiệp đóng gói sẵn, Fresh Garden chọn lối đi riêng khi tập trung vào bánh làm mới trong ngày với nguyên liệu chất lượng cao như kem Anchor, Meiji và sốt Ý.",
        "Ở giai đoạn đầu, thương hiệu tập trung mạnh vào hai dòng sản phẩm chủ lực: bánh kem sinh nhật/sự kiện và bánh mì tươi dinh dưỡng phục vụ bữa sáng, bữa phụ cho các gia đình đô thị."
      ],
      image: "1.1",
      caption: "Cửa hàng bánh tại Hà Nội (Sưu tầm)"
    },
    {
      title: "1.2. Mở rộng quy mô và đa dạng hóa sản phẩm",
      paragraphs: [
        "Từ vài cửa hàng đầu tiên tại Hà Nội, Fresh Garden nhanh chóng mở rộng mạng lưới ra khắp các quận nội thành và nhiều tỉnh thành phía Bắc, cán mốc hơn 100 cửa hàng cùng điểm bán.",
        "Nhờ đầu tư nhà xưởng khép kín, quy trình sản xuất chuyên nghiệp và tiêu chuẩn vệ sinh nghiêm ngặt, thương hiệu nhanh chóng trở thành cái tên quen thuộc với giới văn phòng, học sinh – sinh viên và các gia đình. Bên cạnh các dòng bánh truyền thống có độ ngọt dịu vừa phải, Fresh Garden liên tục cập nhật xu hướng bánh Á – Âu như bánh cuộn chuẩn Nhật, bánh mousse hay bánh mì kẹp tiện lợi."
      ],
      image: "1.2",
      caption: "Mở rộng hơn 100 cửa hàng và điểm bán"
    },
    {
      title: "1.3. Chuyển dịch sang mô hình “Bánh & Cà Phê”",
      paragraphs: [
        "Để bắt kịp nhịp sống năng động, hãng đã thử nghiệm và nhân rộng mô hình Fresh Garden – Bánh và Cà phê. Khách hàng không chỉ ghé mua mang đi mà còn có thể ngồi lại thưởng thức cà phê, trà cùng bánh tươi.",
        "Tuy nhiên, sau hơn 12 năm vận hành, diện mạo cũ vốn gắn liền với sự “tự nhiên, tươi sạch” dần trở nên già dặn so với tệp khách hàng Gen Z. Đó chính là lý do thúc đẩy màn thay đổi nhận diện mang tính bước ngoặt của thương hiệu."
      ],
      image: "1.3",
      caption: "Mô hình kết hợp Bánh và Cà phê hiện đại"
    },
    {
      title: "2. Ý nghĩa chiến lược đằng sau đợt tái định vị thương hiệu",
      paragraphs: [
        "Hơn 15 năm hoạt động mang lại cho Fresh Garden ba lợi thế lớn mà các chuỗi F&B mới nổi khó có được: chất lượng sản phẩm ổn định, tệp khách hàng trung thành và hệ thống vận hành bài bản.",
        "Dẫu vậy, tuổi đời dài cũng đi kèm nguy cơ bị gắn mác “cũ kỹ”. Việc Fresh Garden tái định vị thương hiệu là bước đi thông minh để làm mới bản thân trên nền tảng di sản sẵn có — chứng minh rằng một thương hiệu 15 tuổi vẫn đủ sức bật, sự sáng tạo và tính thời thượng để cạnh tranh sòng phẳng với các chuỗi F&B trẻ trung hiện nay."
      ],
      image: "1.4",
      caption: "Làm mới bản thân trên nền tảng di sản hơn 15 năm"
    },
    {
      title: "3. Giải mã bộ nhận diện thương hiệu mới của Fresh Garden",
      paragraphs: [
        "Logo tinh gọn và giàu năng lượng: Biểu tượng khung vuông chữ “FG” góc cạnh trước đây được gỡ bỏ hoàn toàn, thay bằng phông chữ viết thường bo tròn thân thiện và thanh lịch hơn. Điểm nhấn đắt giá nằm ở chữ “f” trong cụm từ freshgarden, được cách điệu thành hình chiếc lá mầm màu cam hồng rực rỡ — tượng trưng cho sự sinh sôi, tươi mới và năng lượng tích cực.",
        "Bảng màu hiện đại, bắt mắt: Tạm biệt tông xanh lá – nâu truyền thống, thương hiệu chuyển sang sắc xanh dương sẫm kết hợp chữ trắng làm chủ đạo, điểm xuyết cùng tông xanh mint (xanh bạc hà) rạng rỡ. Cách phối màu này nâng tầm cảm giác sang trọng, sạch sẽ và bắt kịp gu thẩm mỹ của giới trẻ.",
        "Tối ưu không gian trải nghiệm tại chỗ: Cửa hàng được thiết kế theo hướng tối giản, trẻ trung với ánh sáng và cách bài trí sản phẩm mở. Không gian mới biến tiệm bánh từ điểm mua mang đi (take-away) thuần túy thành chốn dừng chân lý tưởng để gặp gỡ bạn bè, hẹn hò và làm việc."
      ],
      image: "1.5",
      caption: "Logo và bảng màu nhận diện mới của Fresh Garden"
    },
    {
      title: "4. Giữ vững giá trị cốt lõi trong diện mạo mới",
      paragraphs: [
        "Dù thay đổi mạnh mẽ về hình thức bên ngoài, chiến lược định vị của Fresh Garden vẫn giữ nguyên kim chỉ nam suốt hơn một thập kỷ qua.",
        "Kiên định với thông điệp “Bánh tươi mỗi ngày”. Đây vẫn là lời cam kết cao nhất về chất lượng sản phẩm, độ tươi ngon và an toàn vệ sinh thực phẩm đối với sức khỏe người tiêu dùng. Thay vì phủ nhận quá khứ, Fresh Garden chọn cách kế thừa và làm mới. Sự chuyển mình này giống như lời khẳng định: thương hiệu không cũ đi mà đang lớn lên cùng thế hệ khách hàng — trưởng thành hơn, hiện đại hơn nhưng vẫn giữ trọn sự tận tâm từ những mẻ bánh đầu tiên."
      ],
      image: "1.6",
      caption: "Giữ trọn thông điệp Bánh tươi mỗi ngày trong không gian mới"
    }
  ],
  conclusion: {
    paragraphs: [
      "Màn “thay áo” của Fresh Garden không chỉ là một chiến dịch tiếp thị bề nổi, mà là bước chuyển mình mang tính chiến lược dài hạn. Bằng cách kết hợp khéo léo giữa di sản “Bánh tươi mỗi ngày” và hơi thở đương đại trong thiết kế lẫn không gian trải nghiệm, Fresh Garden đang củng cố vững chắc vị thế trên thị trường, sẵn sàng chinh phục thế hệ khách hàng mới.",
      "Bạn ấn tượng nhất với thay đổi nào trong diện mạo mới của Fresh Garden? Hãy ghé cửa hàng gần nhất để trải nghiệm không gian hiện đại và thưởng thức những mẻ bánh tươi mỗi ngày!"
    ]
  }
};

const FLAVOR_QUIZ_DATA = {
  eyebrow: "Trải nghiệm cá nhân hóa",
  title: "Hôm nay tâm trạng bạn hợp với chiếc bánh nào?",
  subtitle: "Trả lời nhanh 3 câu hỏi để nhận gợi ý combo bánh & nước từ thực đơn mới.",
  questions: [
    {
      question: "Buổi sáng hôm nay của bạn bắt đầu thế nào?",
      options: [
        "Bận rộn, cần nạp năng lượng nhanh cho ngày mới",
        "Thư thả, muốn ngồi nhâm nhi cà phê và đọc sách",
        "Ưu tiên ăn uống nhẹ nhàng, ít ngọt & thanh mát"
      ]
    },
    {
      question: "Bạn thích hương vị và kết cấu bánh như thế nào?",
      options: [
        "Vỏ giòn rụm nhiều lớp, thơm bơ (Bánh sừng bò)",
        "Mềm mịn, béo thanh hòa quyện caramel (Bánh kem tươi)",
        "Bông xốp nhẹ nhàng, ngọt dịu ít đường (Bánh Mây sữa)"
      ]
    },
    {
      question: "Thức uống đi kèm lý tưởng nhất với bạn là?",
      options: [
        "Cà phê cam sả mát lạnh, tỉnh táo",
        "Trà sữa trà xanh ít đường",
        "Trà trái cây nhiệt đới tươi mát"
      ]
    }
  ],
  results: [
    {
      tag: "BỮA SÁNG NĂNG ĐỘNG",
      title: "Bánh sừng bò bơ thơm & Cà phê cam sả",
      image: "8.1",
      description: "Lớp vỏ ngàn lớp giòn rụm từ bơ tự nhiên kết hợp cà phê cam sả thanh mát giúp bạn khởi đầu ngày mới tràn đầy năng lượng."
    },
    {
      tag: "BUỔI CHIỀU THƯ THÁI",
      title: "Bánh kem Caramel muối hồng & Trà sữa trà xanh",
      image: "8.2",
      description: "Vị ngọt thanh hòa quyện caramel muối hồng tinh tế — lựa chọn vừa vặn cho một buổi chiều chậm lại."
    },
    {
      tag: "LỰA CHỌN THANH NHẸ",
      title: "Bánh kem Mây sữa ít ngọt & Trà trái cây nhiệt đới",
      image: "8.3",
      description: "Giảm 30% đường tinh luyện, kết cấu nhẹ bồng bềnh và đóng gói bằng hộp giấy thân thiện môi trường."
    }
  ]
};

const PRODUCT_MENU_ITEMS = [
  {
    name: "Bánh croissant",
    category: "Bánh tươi",
    image: "8.1",
    price: "20.000đ · 48g",
    desc: "Vỏ bánh ngàn lớp giòn nhẹ, thơm bơ tự nhiên, phù hợp cho bữa sáng nhanh gọn cùng cà phê."
  },
  {
    name: "Bánh kem Caramel muối hồng",
    category: "Bánh kem",
    image: "8.2",
    price: "160.000đ · 10 cm",
    desc: "Cốt bánh mềm mịn hòa quyện lớp kem caramel muối hồng ngọt thanh, tinh tế."
  },
  {
    name: "Trà đào 350 ml",
    category: "Đồ uống",
    image: "8.3",
    price: "350 ml · Thanh mát",
    desc: "Hương trà dịu nhẹ kết hợp vị đào tươi mát, cân bằng vị giác khi thưởng thức cùng bánh."
  },
  {
    name: "Bánh bông lan cuộn ruốc",
    category: "Bánh mặn",
    image: "8.4",
    price: "25.000đ · 105g",
    desc: "Bông lan xốp mềm cuộn ruốc đậm đà, tiện lợi cho bữa phụ hoặc nạp năng lượng giữa ngày."
  }
];

const ALL_ARTICLES = [
  {
    slug: "boi-canh-thi-truong-va-co-hoi-tai-dinh-vi",
    category: "rebrand",
    cover: "2.1",
    title: "Xu hướng đổi mới không gian cửa hàng và cơ hội tái định vị Fresh Garden",
    summary: "Đổi mới không gian bán lẻ mở ra cơ hội tái định vị mạnh mẽ, nâng cao trải nghiệm mua sắm và ghi dấu ấn khác biệt tại điểm bán.",
    blocks: [
      {
        type: "p",
        text: "Trong bối cảnh thị trường bánh ngày càng cạnh tranh khốc liệt, chất lượng sản phẩm không còn là yếu tố duy nhất quyết định sự lựa chọn của người tiêu dùng. Việc đổi mới không gian bán lẻ đang mở ra cơ hội tái định vị Fresh Garden mạnh mẽ, giúp thương hiệu nâng cao trải nghiệm mua sắm và ghi dấu ấn khác biệt tại điểm bán."
      },
      { type: "h2", text: "1. Thị trường bánh và sự thay đổi trong trải nghiệm mua sắm" },
      {
        type: "p",
        text: "Thị trường bánh hiện nay ngày càng đa dạng với sự tham gia của nhiều thương hiệu và mô hình kinh doanh mới. Bên cạnh chất lượng, hương vị và giá thành, trải nghiệm khách hàng tại điểm bán đã trở thành yếu tố then chốt ảnh hưởng đến quyết định lựa chọn và đánh giá thương hiệu."
      },
      { type: "img", name: "2.1", caption: "Xu hướng trải nghiệm mua sắm tại cửa hàng bánh hiện đại" },
      {
        type: "p",
        text: "Nếu trước đây cửa hàng chỉ đơn thuần là nơi trưng bày và giao dịch, thì hiện nay, không gian bán lẻ đóng vai trò như một điểm tiếp xúc trực tiếp giữa thương hiệu và khách hàng. Cảm nhận của người mua được hình thành ngay từ:"
      },
      {
        type: "ul",
        items: [
          "Cách bài trí, ánh sáng và phối màu không gian.",
          "Sự thuận tiện trong việc di chuyển và chọn món.",
          "Phong cách phục vụ chuyên nghiệp tại cửa hàng."
        ]
      },
      {
        type: "p",
        text: "Đặc biệt với ngành bánh, khách hàng thường có thói quen trực tiếp quan sát, lựa chọn và đánh giá sản phẩm trước khi thanh toán. Một cửa hàng sạch sẽ, thẩm mỹ và có bố cục khoa học không chỉ tạo cảm giác dễ chịu mà còn thể hiện rõ hình ảnh, cá tính và giá trị cốt lõi của thương hiệu trong dài hạn."
      },

      { type: "h2", text: "2. Xu hướng thiết kế cửa hàng bánh hiện đại hiện nay" },
      {
        type: "p",
        text: "Để tạo sự khác biệt trên thị trường, nhiều thương hiệu bán lẻ đang chuyển dịch từ việc tập trung thuần túy vào công năng trưng bày sang khai thác không gian như một phương tiện truyền tải bản sắc riêng."
      },
      { type: "h2", text: "2.1. Phong cách thiết kế hiện đại và tối giản" },
      {
        type: "p",
        text: "Thiết kế hiện đại, tối giản tập trung vào công năng, đường nét gọn gàng, màu sắc hài hòa và lược bỏ các chi tiết rườm rà. Đối với cửa hàng bánh, phong cách này giúp:"
      },
      {
        type: "ul",
        items: [
          "Mở rộng không gian, tạo cảm giác thông thoáng.",
          "Đưa sản phẩm bánh trở thành tâm điểm thu hút ánh nhìn.",
          "Tạo sự linh hoạt khi thương hiệu cần cập nhật hình ảnh hoặc trang trí theo từng giai đoạn phát triển."
        ]
      },
      { type: "img", name: "2.2", caption: "Phong cách thiết kế tối giản giúp làm nổi bật sản phẩm" },

      { type: "h2", text: "2.2. Tối ưu trải nghiệm khách hàng tại điểm bán" },
      {
        type: "p",
        text: "Đẹp thôi chưa đủ, không gian cửa hàng bánh cần đáp ứng tốt hành trình mua sắm thực tế. Từ lối đi, vị trí kệ trưng bày, khu vực thanh toán đến ánh sáng đều ảnh hưởng trực tiếp đến sự thoải mái của khách hàng. Một bố cục hợp lý sẽ giúp người mua dễ dàng quan sát, chọn lựa và di chuyển mượt mà giữa các khu vực, thay vì gây bất tiện do sắp xếp thiếu khoa học."
      },

      { type: "h2", text: "2.3. Đồng bộ không gian với nhận diện thương hiệu" },
      {
        type: "p",
        text: "Sự thống nhất giữa thiết kế nội thất và bộ nhận diện thương hiệu — từ màu sắc, biển hiệu, vật liệu đến cách bày trí — tạo nên dấu ấn riêng biệt. Tính nhất quán này giúp khách hàng dễ dàng ghi nhớ thương hiệu ngay trong lần trải nghiệm trực tiếp, từ đó củng cố hình ảnh chuyên nghiệp trên thị trường."
      },

      { type: "h2", text: "3. Fresh Garden: Nền tảng vững chắc và cơ hội phát triển điểm bán" },
      {
        type: "p",
        text: "Bắt đầu hành trình phát triển từ 12/2010, thương hiệu bánh tươi Fresh Garden đã khẳng định được vị thế nhờ chú trọng sáng tạo hương vị và duy trì quy trình sản xuất bánh tươi chất lượng."
      },
      { type: "img", name: "2.3", caption: "Nền tảng thương hiệu Fresh Garden từ 12/2010" },
      {
        type: "p",
        text: "Với ngành hàng bánh tươi, chất lượng và độ tươi mới là nền tảng tạo dựng niềm tin. Tuy nhiên, để thích ứng với hành vi tiêu dùng hiện đại, lợi thế sản phẩm cần đi đôi với việc hoàn thiện trải nghiệm tại điểm tiếp xúc quan trọng nhất là hệ thống cửa hàng."
      },
      {
        type: "p",
        text: "Đây chính là thời điểm phù hợp để tái định vị Fresh Garden thông qua việc đầu tư đồng bộ không gian bán lẻ. Một diện mạo mới sẽ giúp tôn vinh giá trị sản phẩm, tối ưu sự tiện lợi khi mua sắm và khắc sâu hình ảnh thương hiệu trong tâm trí người tiêu dùng."
      },

      { type: "h2", text: "4. Thách thức cạnh tranh và các hạng mục cần đổi mới tại cửa hàng" },
      {
        type: "p",
        text: "Khi ranh giới khác biệt về sản phẩm dần thu hẹp, không gian bán lẻ trở thành “vũ khí” giúp thương hiệu giữ chân khách hàng. Đối với Fresh Garden, quá trình làm mới hình ảnh tại điểm bán cần được đánh giá khách quan dựa trên 5 khía cạnh cốt lõi sau:"
      },
      {
        type: "ul",
        items: [
          "Nhận diện mặt tiền: Biển hiệu, màu sắc và cách thể hiện thương hiệu phải nhất quán, nổi bật và dễ nhận biết từ xa.",
          "Thiết kế nội thất: Bố cục cần đảm bảo hài hòa giữa tính thẩm mỹ, công năng sử dụng và sự thông thoáng.",
          "Khu vực trưng bày: Sản phẩm được sắp xếp khoa học, thuận tiện cho việc quan sát và tự lựa chọn.",
          "Ánh sáng và màu sắc: Tạo cảm giác dễ chịu, ấm cúng đồng thời làm nổi bật màu sắc hấp dẫn của bánh.",
          "Trải nghiệm mua sắm: Tối ưu hóa lối di chuyển, khu vực thanh toán và các điểm chạm tương tác với khách hàng."
        ]
      },
      {
        type: "p",
        text: "Việc khảo sát và đánh giá thực tế từng hạng mục tại hệ thống cửa hàng sẽ giúp Fresh Garden lựa chọn giải pháp cải thiện trúng đích, hiệu quả, thay vì chỉ thay đổi yếu tố trang trí bề nổi."
      },
      { type: "img", name: "2.4", caption: "Đổi mới không gian đồng bộ với nhận diện thương hiệu" },
      {
        type: "p",
        text: "Trong thị trường bánh đầy cạnh tranh, đổi mới không gian bán lẻ là bước đi chiến lược mở ra nhiều triển vọng cho Fresh Garden. Định hướng tái định vị theo phong cách hiện đại, trẻ trung và tối giản không chỉ mang lại diện mạo mới đồng bộ, mà còn hoàn thiện trải nghiệm khách hàng tại mỗi điểm bán. Nhờ đó, mỗi chuyến ghé thăm cửa hàng Fresh Garden sẽ không đơn thuần là mua sắm, mà trở thành một trải nghiệm giá trị gắn liền với hình ảnh thương hiệu."
      }
    ]
  },
  {
    slug: "khach-hang-muc-tieu-fresh-garden",
    category: "rebrand",
    cover: "4.1",
    title: "Khách hàng mục tiêu Fresh Garden: Hướng đến trải nghiệm không gian hiện đại, trẻ trung",
    summary: "Chân dung nhóm khách hàng trọng tâm 20–35 tuổi, nhóm gia đình 30–45 tuổi và định hướng tối ưu không gian từ nhu cầu thực tế.",
    blocks: [
      { type: "h2", text: "1. Khách hàng mục tiêu — Trọng tâm trong chiến lược đổi mới không gian Fresh Garden" },
      {
        type: "p",
        text: "Trong thị trường bánh ngày càng đa dạng, khách hàng không chỉ lựa chọn thương hiệu dựa trên chất lượng sản phẩm mà còn quan tâm đến trải nghiệm tại điểm bán. Một cửa hàng có không gian đẹp, cách trưng bày khoa học và phong cách thiết kế phù hợp có thể tạo thiện cảm, góp phần ảnh hưởng đến quyết định lựa chọn thương hiệu."
      },
      { type: "img", name: "4.1", caption: "Nhóm khách hàng trẻ 20–35 tuổi yêu thích không gian hiện đại" },
      {
        type: "p",
        text: "Đối với Fresh Garden, chiến lược đổi mới không gian theo hướng hiện đại, trẻ trung và tối giản cần xuất phát từ việc thấu hiểu khách hàng. Trong đó, nhóm người trẻ từ 20–35 tuổi, đặc biệt là sinh viên, nhân viên văn phòng và người trẻ đã đi làm tại khu vực đô thị, được xác định là nhóm khách hàng trọng tâm cần hướng đến."
      },
      {
        type: "p",
        text: "Đây là nhóm người tiêu dùng có nhu cầu mua bánh đa dạng, thường xuyên tiếp xúc với các xu hướng mới và có sự quan tâm nhất định đến tính thẩm mỹ trong trải nghiệm mua sắm."
      },

      { type: "h2", text: "2. Chân dung khách hàng mục tiêu của Fresh Garden" },
      {
        type: "p",
        text: "Nhóm khách hàng trẻ tuổi thường có nhịp sống năng động, quan tâm đến sự tiện lợi và có xu hướng lựa chọn những thương hiệu phù hợp với phong cách sống hiện đại. Họ có thể mua bánh để sử dụng hằng ngày, ăn nhẹ tại nơi làm việc, gặp gỡ bạn bè hoặc lựa chọn trong những dịp đặc biệt."
      },
      {
        type: "p",
        text: "Bên cạnh nhu cầu về sản phẩm, nhóm khách hàng này cũng chú trọng đến hình ảnh cửa hàng. Một không gian có thiết kế trẻ trung, màu sắc hài hòa, ánh sáng phù hợp và cách bố trí thông thoáng có thể tạo ấn tượng tích cực ngay từ lần đầu ghé thăm."
      },
      { type: "img", name: "4.2", caption: "Khách hàng trẻ và gia đình tại điểm bán Fresh Garden" },
      {
        type: "p",
        text: "Về hành vi tiêu dùng, họ có xu hướng quan tâm đến hình ảnh thương hiệu trên mạng xã hội, tham khảo trải nghiệm của người khác và đánh giá cao những địa điểm có tính thẩm mỹ, thuận tiện khi mua sắm. Vì vậy, không gian cửa hàng không chỉ đóng vai trò phục vụ hoạt động bán hàng mà còn là yếu tố góp phần tạo dựng hình ảnh thương hiệu."
      },
      {
        type: "p",
        text: "Bên cạnh nhóm khách hàng trẻ, Fresh Garden vẫn cần duy trì sự quan tâm đến nhóm khách hàng từ 30–45 tuổi, đặc biệt là các gia đình và người tiêu dùng có nhu cầu mua bánh phục vụ sinh hoạt, gặp gỡ hoặc những dịp kỷ niệm. Nhóm này thường chú trọng đến chất lượng sản phẩm, sự sạch sẽ, tính tiện lợi và cảm giác thoải mái khi mua sắm."
      },

      { type: "h2", text: "3. Khách hàng mong đợi điều gì ở không gian cửa hàng bánh?" },
      {
        type: "p",
        text: "Từ đặc điểm và hành vi tiêu dùng của các nhóm khách hàng, có thể nhận thấy một số nhu cầu nổi bật đối với không gian cửa hàng bánh hiện đại:"
      },
      { type: "img", name: "4.3", caption: "Trải nghiệm mua sắm thuận tiện và đồng nhất" },
      {
        type: "ul",
        items: [
          "Tính thẩm mỹ và khả năng nhận diện: Khách hàng mong muốn tiếp cận những cửa hàng có thiết kế đẹp mắt, màu sắc hài hòa và hình ảnh thương hiệu nhất quán. Đây cũng là yếu tố giúp Fresh Garden tạo dấu ấn khác biệt trong quá trình khách hàng tiếp xúc với cửa hàng.",
          "Sự thuận tiện trong mua sắm: Bố cục thông thoáng, khu vực trưng bày rõ ràng và lối di chuyển hợp lý giúp khách hàng dễ dàng quan sát, lựa chọn sản phẩm và hoàn tất quá trình mua hàng.",
          "Cảm giác thoải mái: Ánh sáng, màu sắc và cách bố trí nội thất cần tạo nên môi trường dễ chịu, thân thiện, phù hợp với nhiều nhóm khách hàng.",
          "Trải nghiệm thương hiệu đồng nhất: Khách hàng mong đợi hình ảnh thương hiệu trên website, mạng xã hội và tại cửa hàng có sự thống nhất. Điều này giúp tạo cảm giác chuyên nghiệp và tăng khả năng ghi nhớ thương hiệu."
        ]
      },

      { type: "h2", text: "4. Định hướng không gian Fresh Garden từ nhu cầu khách hàng" },
      {
        type: "p",
        text: "Từ những đặc điểm trên, định hướng tái định vị Fresh Garden theo phong cách hiện đại – trẻ trung – tối giản là hướng tiếp cận có tiềm năng đáp ứng nhu cầu của nhóm khách hàng mục tiêu."
      },
      {
        type: "p",
        text: "Không gian mới cần tập trung vào thiết kế mặt tiền dễ nhận diện, nội thất gọn gàng, màu sắc hài hòa và khu vực trưng bày sản phẩm khoa học. Các chi tiết trang trí nên được lựa chọn có chủ đích nhằm tạo điểm nhấn mà không làm mất đi sự thông thoáng của tổng thể."
      },
      { type: "img", name: "4.4", caption: "Không gian cân bằng giữa thẩm mỹ hiện đại và công năng" },
      {
        type: "p",
        text: "Đặc biệt, việc đổi mới không gian cần đảm bảo sự cân bằng giữa tính thẩm mỹ và công năng. Một cửa hàng hiện đại không chỉ thu hút khách hàng trẻ mà còn phải tạo cảm giác gần gũi, thuận tiện cho những khách hàng trưởng thành và gia đình."
      },
      {
        type: "p",
        text: "Qua đó, Fresh Garden có thể từng bước xây dựng hình ảnh thương hiệu trẻ trung hơn, cải thiện trải nghiệm mua sắm và tạo sự kết nối với khách hàng thông qua không gian cửa hàng."
      },
      {
        type: "p",
        text: "Thấu hiểu khách hàng mục tiêu là nền tảng quan trọng trong chiến lược tái định vị không gian Fresh Garden. Việc hướng đến nhóm khách hàng trẻ từ 20–35 tuổi, đồng thời duy trì sự phù hợp với khách hàng gia đình và người tiêu dùng trưởng thành, giúp thương hiệu có cơ sở xây dựng một không gian vừa hiện đại, trẻ trung vừa thân thiện và thuận tiện."
      },
      {
        type: "p",
        text: "Fresh Garden hướng đến không chỉ là nơi khách hàng lựa chọn những sản phẩm bánh yêu thích mà còn là không gian mua sắm hiện đại, nơi trải nghiệm và hình ảnh thương hiệu được kết nối một cách hài hòa."
      }
    ]
  },
  {
    slug: "tu-tiem-banh-mua-mang-di-den-diem-hen-ngoi-lai",
    category: "space",
    cover: "9.3",
    title: "Fresh Garden diện mạo mới: Từ tiệm bánh mua mang đi đến điểm hẹn ngồi lại thoải mái",
    summary: "Chuyển dịch từ mô hình mua mang đi sang không gian cân bằng giữa quầy bánh mở và khu vực bàn ghế thư giãn.",
    blocks: [
      {
        type: "p",
        text: "Một thương hiệu gắn bó lâu năm thường in sâu trong tâm trí khách hàng bằng những thói quen rất rõ nét: màu sắc bảng hiệu, cách bài trí quầy kệ hay nhịp ghé mua nhanh gọn mỗi ngày. Suốt hơn 15 năm qua, Fresh Garden đã trở thành điểm dừng chân gắn liền với nhiều góc phố Hà Nội — nơi ghé qua cho những buổi sáng vội vã hay những dịp chọn bánh kỷ niệm. Tuy nhiên, khi nhịp sống đô thị thay đổi, nhu cầu của thực khách không còn dừng lại ở việc mua nhanh mang về mà mở rộng sang mong muốn có một chỗ ngồi thoải mái để thưởng thức bánh và đồ uống ngay tại quán."
      },
      { type: "img", name: "9.1", caption: "Không gian cửa hàng Fresh Garden diện mạo mới" },
      { type: "h2", text: "Bước chuyển mình trong không gian và nhận diện của Fresh Garden" },
      {
        type: "p",
        text: "Từ thực tế đó, Fresh Garden diện mạo mới đã từng bước được triển khai theo hướng trẻ trung và cởi mở hơn. Sự đổi mới không chỉ thể hiện ở bảng màu nhận diện tươi sáng hay đường nét logo mềm mại, mà nằm ở việc tái cấu trúc toàn bộ bố cục bên trong cửa hàng."
      },
      {
        type: "p",
        text: "Nếu mô hình cũ ưu tiên tối đa diện tích quầy kệ phục vụ khách mua mang đi (take-away), thì không gian mới lại tạo nên sự cân bằng hài hòa giữa:"
      },
      {
        type: "ul",
        items: [
          "Quầy bánh mở: Dễ quan sát, thuận tiện lựa chọn và làm nổi bật sự tươi mới của sản phẩm.",
          "Khu vực bàn ghế thư giãn: Tiện nghi, thoáng đãng để khách hàng dừng chân nghỉ ngơi, trò chuyện."
        ]
      },
      { type: "h2", text: "Không chỉ là tiệm bánh, mà là điểm hẹn trải nghiệm" },
      {
        type: "p",
        text: "Nhìn chung, sự thay đổi trong thiết kế của Fresh Garden không chỉ dừng lại ở việc làm mới vẻ bề ngoài, mà còn thể hiện nỗ lực thấu hiểu khách hàng hiện đại. Với phong cách trẻ trung, tối giản và thoáng đãng, cửa hàng mang đến cảm giác gần gũi, trọn vẹn hơn trong mỗi lần ghé thăm."
      },
      {
        type: "p",
        text: "Giờ đây, Fresh Garden không đơn thuần là nơi mua những chiếc bánh tươi, mà dần trở thành điểm hẹn để thưởng thức đồ uống, gặp gỡ bạn bè và tận hưởng những phút giây thư giãn. Đây chính là bước chuyển quan trọng trong hành trình tái định vị Fresh Garden, đưa thương hiệu đến gần hơn với phong cách sống năng động và nhu cầu trải nghiệm ngày càng đa dạng của người tiêu dùng."
      },
      { type: "p", text: "Fresh Garden — Rộng chỗ ngồi, trọn trải nghiệm." }
    ]
  },
  {
    slug: "khong-gian-ben-ngoai-cua-hang",
    category: "space",
    cover: "hero-store",
    title: "Fresh Garden tái định vị: Diện mạo mới tươi sáng và hiện đại ngay từ góc phố",
    summary: "Mặt tiền mỗi cửa hàng trở thành điểm chạm thị giác ấn tượng, gọn gàng, sáng sủa và gần gũi ngay giữa phố thị.",
    blocks: [
      {
        type: "p",
        text: "Sau bước chuyển mình trong chiến lược tái định vị thương hiệu, Fresh Garden mang đến một luồng gió mới đầy sức sống cho hệ thống cửa hàng. Không chỉ đổi mới ở sản phẩm hay không gian thưởng thức bên trong, mặt tiền mỗi cửa hàng giờ đây trở thành điểm chạm thị giác ấn tượng, mời gọi khách hàng dừng chân giữa nhịp sống hối hả của thành phố."
      },
      { type: "img", name: "hero-store", caption: "Diện mạo bên ngoài cửa hàng Fresh Garden tươi sáng và hiện đại" },
      {
        type: "p",
        text: "Với tinh thần trẻ trung và tối giản, diện mạo bên ngoài của Fresh Garden dễ dàng thu hút ánh nhìn của người qua đường. Thay vì sự cầu kỳ, thương hiệu lựa chọn cách thể hiện gọn gàng, sáng sủa và đồng bộ, giúp hình ảnh cửa hàng trở nên nổi bật mà vẫn giữ được nét tinh tế, gần gũi vốn có."
      },
      {
        type: "p",
        text: "Ngay khi bước lại gần, thực khách có thể cảm nhận rõ sự cởi mở và thân thiện. Ánh sáng tự nhiên chan hòa cùng mảng xanh tươi mát xung quanh tạo nên một tổng thể dễ chịu, xua tan cảm giác ngột ngạt của phố thị. Tùy vào từng thời điểm trong năm, không gian lại khoác lên mình những nét chấm phá sinh động theo mùa, mang đến sự hào hứng mỗi khi ghé thăm."
      },
      { type: "img", name: "6.1", caption: "Infographic không gian bên ngoài cửa hàng Fresh Garden" },
      {
        type: "p",
        text: "Sự thay đổi lần này cho thấy nỗ lực của Fresh Garden trong việc nâng cao trải nghiệm khách hàng ngay từ giây phút đầu tiên. Dù bạn chỉ tạt qua mua nhanh một chiếc bánh cho buổi sáng bận rộn hay tìm kiếm một món quà ngọt ngào dịp cuối tuần, diện mạo mới của cửa hàng luôn sẵn sàng mang đến cảm giác thoải mái và hài lòng."
      }
    ]
  },
  {
    slug: "khong-gian-ben-trong-cua-hang",
    category: "space",
    cover: "9.3",
    title: "Fresh Garden diện mạo mới: Hơn cả một tiệm bánh quen thuộc",
    summary: "Trải nghiệm mua bánh mở ra một không gian trọn vẹn hơn cho những khoảng nghỉ ngắn trong ngày.",
    blocks: [
      {
        type: "p",
        text: "Giữa nhịp sống vội vã, một góc nhỏ để chậm lại vài phút bên hương bánh mới ra lò luôn mang đến cảm giác dễ chịu khó tả. Với Fresh Garden diện mạo mới, trải nghiệm mua bánh giờ đây không còn dừng lại ở việc ghé ngang lấy đồ thật nhanh rồi rời đi, mà mở ra một không gian trọn vẹn hơn cho những khoảng nghỉ ngắn trong ngày."
      },
      { type: "video", caption: "Video khám phá không gian bên trong cửa hàng Fresh Garden" },
      { type: "h2", text: "Vì sao một không gian tiệm bánh đẹp lại quan trọng đến vậy?" },
      {
        type: "p",
        text: "Ngày nay, thực khách tìm đến một cửa hàng bánh tươi không chỉ vì hương vị quen thuộc, mà còn vì cảm xúc khi bước vào. Một không gian Fresh Garden được đầu tư chỉn chu về thẩm mỹ giúp bữa sáng hay buổi xế trở nên nhẹ nhàng, nhiều năng lượng hơn. Đó cũng là lý do những thay đổi về diện mạo luôn nhận được sự quan tâm lớn từ cộng đồng yêu ẩm thực và thích khám phá các địa điểm mới."
      },
      { type: "h2", text: "Gợi ý thời điểm lý tưởng để ghé thăm" },
      {
        type: "p",
        text: "Để tận hưởng trọn vẹn sự thư thái mà không phải chờ đợi lâu, bạn có thể cân nhắc ghé cửa hàng vào buổi sáng sớm hoặc đầu giờ chiều trong tuần. Đây là lúc ánh sáng đẹp nhất, bánh tươi được lên kệ đầy đủ và không khí cũng đủ yên tĩnh để bạn nhâm nhi đồ uống, làm việc nhẹ nhàng hoặc trò chuyện cùng bạn bè."
      },
      {
        type: "p",
        text: "Bạn đã có dịp ghé thăm cửa hàng nào mang diện mạo mới của Fresh Garden chưa? Hãy để lại cảm nhận của bạn ở phần bình luận bên dưới nhé!"
      }
    ]
  },
  {
    slug: "mot-dien-mao-moi-nhung-gia-tri-than-quen",
    category: "space",
    cover: "9.2",
    title: "Fresh Garden — Một diện mạo mới, những giá trị thân quen",
    summary: "Sắc xanh mới, không gian nơi trải nghiệm được bắt đầu và diện mạo thay đổi nhưng hương vị vẫn vẹn nguyên.",
    blocks: [
      {
        type: "p",
        text: "Một tiệm bánh để lại ấn tượng không chỉ bởi hương vị sản phẩm mà còn bởi cảm giác khi khách hàng bước vào cửa hàng. Đó có thể là mùi bánh thơm mới ra lò, những chiếc bánh được trưng bày đẹp mắt hay một không gian khiến người ta muốn nán lại lâu hơn. Với Fresh Garden, không gian cũng là một phần trong câu chuyện xây dựng thương hiệu ấy."
      },
      {
        type: "p",
        text: "Trong cuộc phỏng vấn với VTC News, bà Nguyễn Thu Hà — nhà sáng lập Fresh Garden từng chia sẻ về những tiệm bánh tại Nhật Bản, Đài Loan và Hong Kong khiến bà ấn tượng: “Lần nào vào tiệm bánh của họ cũng mê, mê từ mùi hương khi bước vào cửa tiệm, đến sản phẩm đa dạng với cách bài trí tinh tế.”"
      },
      { type: "h2", text: "Sắc xanh mới — Dấu ấn cho một Fresh Garden trẻ trung hơn" },
      {
        type: "p",
        text: "Sau nhiều năm gắn bó với hình ảnh cửa hàng quen thuộc, Fresh Garden đang mang đến một diện mạo mới với sắc xanh nhận diện nổi bật. Nếu trước đây hình ảnh thương hiệu gắn với phong cách cửa hàng truyền thống, thì diện mạo mới hướng đến cảm giác trẻ trung, tươi sáng và hiện đại hơn."
      },
      { type: "img", name: "9.2", caption: "Chi tiết sắc xanh được ứng dụng trên quầy, tường và khu vực trưng bày" },
      {
        type: "p",
        text: "Sắc xanh không chỉ tạo nên điểm nhấn thị giác mà còn gợi liên tưởng đến sự tươi mới, nhẹ nhàng và gần gũi với thiên nhiên. Khi được kết hợp cùng cách bài trí và hệ thống nhận diện đồng bộ, màu sắc trở thành yếu tố giúp Fresh Garden tạo dấu ấn riêng."
      },
      { type: "h2", text: "Không gian mới — Nơi trải nghiệm được bắt đầu" },
      {
        type: "p",
        text: "Đối với khách hàng, không gian cửa hàng ảnh hưởng trực tiếp đến cảm nhận trong mỗi lần mua sắm. Một quầy bánh được sắp xếp khoa học giúp khách dễ dàng quan sát và lựa chọn; màu sắc và cách bài trí tạo nên cảm giác thoải mái khi ghé thăm. Quan trọng hơn, cửa hàng còn là nơi lưu giữ những khoảnh khắc rất đời thường: chọn một chiếc bánh kem cho ngày sinh nhật, mua vài chiếc bánh ngọt cho buổi gặp gỡ bạn bè hay ghé qua mua bữa sáng trước giờ làm."
      },
      { type: "img", name: "9.3", caption: "Góc nhìn rộng thể hiện cách bố trí không gian cửa hàng" },
      { type: "h2", text: "Diện mạo thay đổi, hương vị vẫn vẹn nguyên" },
      {
        type: "p",
        text: "Dù khoác lên mình sắc xanh mới và một diện mạo hiện đại hơn, Fresh Garden vẫn giữ lại điều quan trọng nhất: những sản phẩm bánh tươi đã trở nên quen thuộc với khách hàng. Từ bánh mì cho bữa sáng, bánh ngọt cho những giờ nghỉ ngắn đến bánh kem trong các dịp đặc biệt, mỗi sản phẩm vẫn là một phần trong hành trình đồng hành cùng khách hàng."
      },
      {
        type: "p",
        text: "Bởi một không gian mới có thể tạo nên ấn tượng đầu tiên, nhưng chất lượng và hương vị mới là điều khiến khách hàng muốn quay trở lại."
      },
      { type: "img", name: "9.4", caption: "Tổng hợp các dòng bánh đặc trưng của Fresh Garden" }
    ]
  },
  {
    slug: "thuc-don-fresh-garden-cho-nhung-buoi-ngoi-lai",
    category: "product",
    cover: "11.4",
    title: "Không chỉ có bánh ngọt: Thực đơn Fresh Garden cho những buổi ngồi lại trọn vẹn",
    summary: "Mở rộng danh mục từ bánh tươi nướng mỗi ngày sang bánh mặn, bánh lạnh tráng miệng và đồ uống pha chế theo từng khung giờ.",
    blocks: [
      {
        type: "p",
        text: "Khi không gian cửa hàng mở rộng để khách hàng nán lại lâu hơn, bài toán đặt ra cho Fresh Garden không chỉ là thêm bàn ghế mà còn là làm sao để thực đơn đủ sức giữ chân thực khách qua nhiều khung giờ khác nhau. Nếu chỉ tập trung vào các dòng bánh ngọt hay bánh kem truyền thống, trải nghiệm ngồi tại quán sẽ khó đáp ứng trọn vẹn nhu cầu ăn uống đa dạng từ sáng đến tối của người tiêu dùng hiện đại."
      },
      { type: "img", name: "8.6", caption: "Tủ bánh đa dạng các dòng bánh tươi, bánh mặn phục vụ suốt cả ngày" },
      {
        type: "p",
        text: "Bởi vậy, song hành cùng việc nâng cấp không gian, Fresh Garden tiến hành mở rộng và sắp xếp lại danh mục sản phẩm theo hướng cân bằng hơn. Bên cạnh thế mạnh cốt lõi là các dòng bánh tươi nướng mỗi ngày, thực đơn được bổ sung thêm nhóm bánh mặn giàu năng lượng cho bữa chính nhanh gọn, các dòng bánh lạnh tráng miệng cho buổi chiều thư giãn và hệ đồ uống pha chế giúp cân bằng vị giác khi thưởng thức tại chỗ."
      },
      {
        type: "p",
        text: "Khám phá chi tiết thực đơn và gợi ý ghép món cho từng khung giờ tại Fresh Garden ngay dưới đây:"
      },
      { type: "img", name: "8.5", caption: "Infographic thực đơn và gợi ý ghép món tại Fresh Garden" },
      {
        type: "p",
        text: "Sự mở rộng về thực đơn cho thấy bước đi tính toán kỹ lưỡng của Fresh Garden trong chiến dịch tái định vị lần này. Khi chiếc bánh tươi quen thuộc được đặt cạnh một ly trà mát và một chỗ ngồi dễ chịu, trải nghiệm tại cửa hàng không còn chỉ là hành động mua sắm đơn thuần, mà trở thành một thói quen thưởng thức trọn vẹn mỗi ngày."
      },
      { type: "p", text: "Fresh Garden — Rộng chỗ ngồi, trọn trải nghiệm." }
    ]
  },
  {
    slug: "5-gia-tri-cot-loi-fresh-garden",
    category: "story",
    cover: "5.3",
    title: "5 giá trị cốt lõi làm nên thương hiệu Fresh Garden",
    summary: "Chất lượng – Tươi mới – Sáng tạo – Trải nghiệm – Khách hàng và thông điệp diện mạo mới, tiếp nối giá trị.",
    blocks: [
      {
        type: "p",
        text: "Một thương hiệu bền vững không chỉ được ghi nhớ qua tên gọi, logo hay diện mạo bên ngoài, mà còn được định hình bởi những giá trị mà thương hiệu kiên trì xây dựng và theo đuổi. Với Fresh Garden, những giá trị ấy được thể hiện qua sự chú trọng đến chất lượng và độ tươi ngon của từng sản phẩm, tinh thần không ngừng đổi mới để thích ứng với thị hiếu khách hàng, cùng mong muốn mang đến những trải nghiệm ngày càng tiện nghi và gần gũi hơn."
      },
      {
        type: "p",
        text: "Trên hành trình ấy, Fresh Garden xác định năm giá trị cốt lõi: Chất lượng – Tươi mới – Sáng tạo – Trải nghiệm – Khách hàng."
      },
      { type: "h2", text: "01. Chất lượng — Nền tảng của mọi sản phẩm" },
      {
        type: "p",
        text: "Với Fresh Garden, chất lượng được quan tâm từ khâu lựa chọn nguyên liệu, chế biến đến khi hoàn thiện chiếc bánh. Thương hiệu chú trọng duy trì chất lượng đồng đều giữa các sản phẩm, giúp khách hàng có được trải nghiệm ổn định trong mỗi lần lựa chọn."
      },
      { type: "img", name: "5.1", caption: "Thợ làm bánh Fresh Garden chăm chút tỉ mỉ trong từng công đoạn" },

      { type: "h2", text: "02. Tươi mới — Không ngừng đổi mới để thích ứng" },
      {
        type: "p",
        text: "Sự tươi mới được thể hiện từ sản phẩm đến diện mạo thương hiệu. Fresh Garden làm mới hình ảnh bằng phong cách thiết kế trẻ trung, hiện đại và không gian cửa hàng thoáng đãng, thuận tiện hơn — mang đến cảm giác mới mẻ nhưng vẫn giữ được nét thân quen."
      },
      { type: "img", name: "5.2", caption: "Quầy bánh tươi trong không gian cửa hàng mới" },

      { type: "h2", text: "03. Sáng tạo — Khơi nguồn cảm hứng trong từng chiếc bánh" },
      {
        type: "p",
        text: "Fresh Garden phát triển sản phẩm với nhiều lựa chọn về hương vị, kiểu dáng và cách trình bày, đáp ứng những sở thích khác nhau của khách hàng. Với bánh ngọt, trải nghiệm thưởng thức bắt đầu ngay từ cái nhìn đầu tiên."
      },
      { type: "img", name: "5.3", caption: "Sự sáng tạo trong hương vị và tạo hình ở mỗi chiếc bánh" },

      { type: "h2", text: "04. Trải nghiệm — Chăm chút từ không gian đến cảm nhận" },
      {
        type: "p",
        text: "Không gian và sản phẩm cùng tạo nên cảm nhận của khách hàng về thương hiệu. Khu vực trưng bày khoa học, khu vực chỗ ngồi, hệ thống ánh sáng và chất lượng phục vụ kết hợp hài hòa để mỗi lần ghé thăm trở thành một trải nghiệm đáng nhớ."
      },
      { type: "img", name: "5.4", caption: "Khách hàng thưởng thức bánh và trải nghiệm không gian mới" },

      { type: "h2", text: "05. Khách hàng — Trọng tâm trong mọi định hướng phát triển" },
      { type: "img", name: "5.5", caption: "Khách hàng lựa chọn sản phẩm tại Fresh Garden" },
      {
        type: "p",
        text: "Mọi định hướng phát triển đều bắt đầu từ nhu cầu của khách hàng. Fresh Garden coi sự hài lòng và góp ý thực tế của người tiêu dùng là căn cứ quan trọng để hoàn thiện sản phẩm, không gian và dịch vụ."
      },

      { type: "h2", text: "Fresh Garden — Diện mạo mới, tiếp nối giá trị" },
      {
        type: "p",
        text: "Trên nền tảng năm giá trị cốt lõi: Chất lượng, Tươi mới, Sáng tạo, Trải nghiệm và Khách hàng, diện mạo mới mở ra một cách thể hiện gần gũi hơn với nhịp sống hiện đại. Fresh Garden — Diện mạo mới, tiếp nối những giá trị làm nên sự thân quen."
      },
      { type: "img", name: "5.6", caption: "Fresh Garden — Diện mạo mới, tiếp nối giá trị" }
    ]
  },
  {
    slug: "phong-van-fresh-garden-qua-goc-nhin-khach-hang",
    category: "story",
    cover: "10.2",
    title: "Phỏng vấn: Fresh Garden qua góc nhìn khách hàng — Diện mạo mới, cảm nhận ra sao?",
    summary: "Chia sẻ từ khách hàng lâu năm (chị Mai Phương, 28 tuổi), khách hàng mới (Ngọc Mai, 20 tuổi) và khách hàng thường xuyên (chị Thu Hà, 32 tuổi).",
    blocks: [
      {
        type: "p",
        text: "Một thương hiệu có thể thay đổi cách xuất hiện trước khách hàng, nhưng điều khiến khách hàng nhớ đến thương hiệu đôi khi lại nằm ở những điều rất đỗi quen thuộc: hương vị của một chiếc bánh từng yêu thích, thói quen ghé mua bánh sau giờ làm hay cảm giác thân thuộc mỗi khi bước vào cửa hàng quen."
      },
      { type: "h2", text: "Khách hàng lâu năm nhìn nhận diện mạo mới như thế nào?" },
      {
        type: "p",
        text: "Đối với chị Mai Phương (28 tuổi), một khách hàng đã gắn bó nhiều năm với Fresh Garden, sự thay đổi được nhận ra rõ rệt ngay từ màu sắc và logo mới."
      },
      { type: "img", name: "10.1", caption: "Phỏng vấn khách hàng lâu năm — chị Mai Phương (28 tuổi)" },
      {
        type: "p",
        text: "“Lúc đầu tôi cũng hơi bất ngờ vì cửa hàng trông khác khá nhiều so với hình ảnh mình vẫn nhớ. Màu sắc hiện tại sáng hơn, logo mềm mại và trẻ trung hơn. Nhưng khi quay lại, điều quan trọng nhất vẫn là những món bánh quen thuộc vẫn giữ trọn chất lượng như trước”, chị Phương chia sẻ."
      },

      { type: "h2", text: "Không gian mới — Điểm chạm đầu tiên với khách hàng mới" },
      {
        type: "p",
        text: "Ở một góc nhìn khác, với Ngọc Mai (20 tuổi), trước đây bạn chưa có thói quen ghé mua bánh tại Fresh Garden. Trong một lần đi ngang qua cửa hàng, mặt tiền với màu sắc tươi sáng đã thu hút sự chú ý và khiến bạn quyết định bước vào trải nghiệm."
      },
      {
        type: "p",
        text: "“Ấn tượng đầu tiên của em là cửa hàng khá bắt mắt, không gian sáng sủa, bên trong sắp xếp gọn gàng và dễ quan sát các loại bánh. Một cửa hàng đẹp khiến em muốn vào thử, nhưng chính bánh hợp khẩu vị và mức giá hợp lý mới là lý do để em quay lại”, Ngọc Mai kể lại."
      },
      { type: "img", name: "10.2", caption: "Phỏng vấn khách hàng mới — Ngọc Mai (20 tuổi)" },

      { type: "h2", text: "Trải nghiệm từ góc nhìn khách hàng thường xuyên" },
      {
        type: "p",
        text: "Chị Thu Hà (32 tuổi) nhận thấy màu sắc tươi sáng và cách bài trí mới tạo cảm giác thoáng đãng hơn, giúp sản phẩm trở thành điểm nhấn khi bước vào cửa hàng."
      },
      { type: "img", name: "10.3", caption: "Phỏng vấn khách hàng thường xuyên — chị Thu Hà (32 tuổi)" },
      {
        type: "p",
        text: "“Khi bước vào một cửa hàng sáng sủa, sản phẩm trưng bày rõ ràng, mình cảm thấy thoải mái hơn và muốn dành thêm thời gian để lựa chọn. Tôi hy vọng cửa hàng tiếp tục chăm chút không gian và bổ sung thêm nhiều sản phẩm phù hợp với đa dạng nhu cầu”, chị Hà chia sẻ."
      },

      { type: "h2", text: "Diện mạo mới cần đi cùng trải nghiệm trọn vẹn" },
      {
        type: "p",
        text: "Ba góc nhìn, ba trải nghiệm khác nhau nhưng đều gặp nhau ở một điểm: diện mạo hiện đại giúp Fresh Garden tạo ấn tượng tốt hơn, còn chất lượng bánh, sự chỉn chu và cảm giác dễ chịu trong mỗi lần ghé thăm mới là điều giữ khách hàng ở lại lâu dài."
      },
      { type: "p", text: "Fresh Garden — Mới từ ánh nhìn, ngọt từ vị giác." }
    ]
  },
  {
    slug: "loi-hua-thuong-hieu-fresh-garden",
    category: "story",
    cover: "11.4",
    title: "Lời hứa thương hiệu: Khi tiệm bánh quen mở ra một điểm hẹn mới",
    summary: "Giữ nguyên cái gốc “bánh tươi mỗi ngày”, mở rộng không gian ngồi lại và hoàn thiện thực đơn cho những buổi nán lại lâu hơn.",
    blocks: [
      {
        type: "p",
        text: "Một thương hiệu có thể làm mới diện mạo để bắt kịp nhịp sống hiện đại, nhưng điều giữ khách hàng ở lại sau cùng vẫn là sự tử tế trong từng trải nghiệm nhỏ. Với Fresh Garden, hành trình tái định vị không chỉ dừng lại ở việc thay đổi màu sắc nhận diện hay cách bài trí, mà còn là một lời hứa nghiêm túc dành cho khách hàng ở chặng đường tiếp theo."
      },
      { type: "img", name: "11.1", caption: "Fresh Garden — Rộng chỗ ngồi, trọn trải nghiệm" },
      { type: "h2", text: "Giữ nguyên cái gốc “bánh tươi mỗi ngày” giữa những đổi mới" },
      {
        type: "p",
        text: "Trong diện mạo mới, khu vực trưng bày bánh được thiết kế mở và trực diện hơn, giúp khách hàng dễ dàng quan sát từng dòng bánh vừa ra lò trong ngày. Từ bánh kem cho dịp đặc biệt đến mousse, tiramisu, chiffon hay su kem, quy trình tuyển chọn nguyên liệu và tiêu chuẩn làm bánh mới mỗi ngày vẫn được duy trì nghiêm ngặt."
      },
      { type: "img", name: "11.2", caption: "Quầy bánh tươi mỗi ngày với đa dạng dòng bánh" },
      { type: "h2", text: "Mở rộng không gian ngồi lại: Lời hứa về một điểm hẹn gần gũi" },
      {
        type: "p",
        text: "Ở những cửa hàng diện mạo mới, không gian ngồi lại được bố trí gọn gàng, tận dụng ánh sáng tự nhiên để tạo cảm giác dễ chịu ngay khi bước vào. Dù là một khách hàng đi một mình cần góc nhỏ yên tĩnh để ăn sáng, đọc sách ngắn giờ, hay nhóm bạn tìm nơi trò chuyện nhẹ nhàng vào buổi chiều, Fresh Garden đều hướng đến sự thoải mái và tự nhiên nhất."
      },
      { type: "img", name: "11.3", caption: "Không gian ngồi lại thoáng sáng, gần gũi" },
      { type: "h2", text: "Hoàn thiện thực đơn: Không chỉ có bánh ngọt cho những buổi nán lại lâu hơn" },
      {
        type: "p",
        text: "Bên cạnh bánh ngọt và bánh kem thế mạnh, thực đơn mới bổ sung thêm bánh mặn và món ăn nhẹ như croissant, bánh mì áp chảo, burger hay pizza mini — đi kèm cà phê, trà trái cây và các món nước thanh mát được cân chỉnh hương vị để kết hợp hài hòa khi dùng chung với bánh."
      },
      { type: "img", name: "11.4", caption: "Thực đơn bánh và đồ uống hài hòa cho mọi khung giờ" },
      { type: "h2", text: "Hành trình làm mới bắt đầu từ sự lắng nghe khách hàng" },
      {
        type: "p",
        text: "Fresh Garden không chọn cách thay đổi để trở thành một thương hiệu xa lạ. Thay vào đó, thương hiệu mở rộng thêm một khoảng ngồi, thêm vài lựa chọn hợp khẩu vị để đồng hành sâu hơn với nhịp sống thường nhật của khách hàng."
      },
      { type: "p", text: "Fresh Garden — Rộng chỗ ngồi, trọn trải nghiệm." }
    ]
  }
];

// =========================================================================
// 1. INITIAL DATA (Users, 22 Products with Skin-Tagged Reviews, Batches, Orders)
// =========================================================================
function getToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeVN(str) {
  return String(str ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function isValidVNPhone(phone) {
  const cleaned = String(phone || '').replace(/[\s.-]/g, '');
  return /^(0|\+84)[0-9]{8,10}$/.test(cleaned);
}

function hashPassword(pw) {
  const s = 'leclat_v1_' + String(pw || '');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'h_' + (h >>> 0).toString(16);
}

const INITIAL_USERS = [
  { id: 'u-admin', name: "Quản trị viên L'Éclat", email: 'admin@leclat.vn', password: hashPassword('Admin@123'), phone: '0900000001', address: '128 Nguyễn Huệ, Q.1, TP.HCM', role: 'admin', provider: 'Email', linkedProviders: ['Email'], bonusPoints: 0, createdAt: '01/11/2026', lastLogin: '30/11/2026 12:00' },
  { id: 'u-cust1', name: 'Nguyễn Minh Anh', email: 'khachhang@leclat.vn', password: hashPassword('123456'), phone: '0908123456', address: '128 Nguyễn Huệ, Phường Bến Nghé, Q.1, TP.HCM', role: 'customer', provider: 'Email', linkedProviders: ['Email'], bonusPoints: 50, createdAt: '15/11/2026', lastLogin: '29/11/2026 19:30' }
];

const INITIAL_PRODUCTS = [
  {
    id: 'p1', imageUrl: 'images/p1.jpg', name: 'Gel Rửa Mặt Bí Đao Cocoon', brand: 'Cocoon', segment: 'Bình dân',
    category: 'Chăm sóc da', routineStep: 'Làm sạch', origin: 'Việt Nam', estDays: 60,
    skinTypes: ['Da dầu', 'Da mụn', 'Da hỗn hợp'], actives: ['BHA/Salicylic Acid', 'Niacinamide'],
    concerns: ['mụn', 'cấp ẩm'], rating: 4.8, reviewCount: 342, shape: 'bottle', bottleColor: '#4A6B4E',
    benefits: 'Làm sạch sâu bã nhờn, giảm dầu thừa và hỗ trợ ngăn ngừa mụn ẩn mà không gây khô căng.',
    ingredients: 'Aqua, Cocamidopropyl Betaine, Benincasa Cerifera (Bí đao) Fruit Extract, Niacinamide, Salicylic Acid (BHA), Centella Asiatica Extract, Melaleuca Alternifolia Leaf Oil.',
    variants: [
      { id: 'p1-v1', label: '140ml', ml: 140, price: 195000, originalPrice: 245000, stock: 34 },
      { id: 'p1-v2', label: '310ml', ml: 310, price: 295000, originalPrice: 360000, stock: 18 }
    ],
    reviews: [
      { user: 'Thảo Vy', skinType: 'Da dầu', date: '18/11/2026', rating: 5, comment: 'Rửa xong da thoáng sạch, mùi tràm trà dịu nhẹ rất dễ chịu.' },
      { user: 'Hoàng Nam', skinType: 'Da mụn', date: '10/11/2026', rating: 5, comment: 'Dùng hợp da dầu mụn, giá bình dân mà chất lượng vượt mong đợi.' }
    ]
  },
  {
    id: 'p2', imageUrl: 'images/p2.jpg', name: 'Sữa Rửa Mặt Tạo Bọt CeraVe Foaming Cleanser', brand: 'CeraVe', segment: 'Bình dân',
    category: 'Chăm sóc da', routineStep: 'Làm sạch', origin: 'Mỹ', estDays: 90,
    skinTypes: ['Da dầu', 'Da hỗn hợp', 'Da nhạy cảm', 'Da mụn'], actives: ['Niacinamide', 'Hyaluronic Acid'],
    concerns: ['mụn', 'cấp ẩm'], rating: 4.9, reviewCount: 518, shape: 'pump', bottleColor: '#2E7D7B',
    benefits: 'Làm sạch bụi bẩn, dầu thừa đồng thời bảo vệ hàng rào ẩm tự nhiên nhờ 3 Ceramides thiết yếu.',
    ingredients: 'Aqua, Cocamidopropyl Hydroxysultaine, Glycerin, Niacinamide, Ceramide NP, Ceramide AP, Ceramide EOP, Sodium Hyaluronate.',
    variants: [
      { id: 'p2-v1', label: '236ml', ml: 236, price: 275000, originalPrice: 330000, stock: 26 },
      { id: 'p2-v2', label: '473ml', ml: 473, price: 420000, originalPrice: 495000, stock: 12 }
    ],
    reviews: [{ user: 'Ngọc Hân', skinType: 'Da nhạy cảm', date: '22/11/2026', rating: 5, comment: 'Rửa dịu nhẹ, không hề bị căng rát sau khi dùng.' }]
  },
  {
    id: 'p3', imageUrl: 'images/p3.jpg', name: 'Tinh Chất Garnier Bright Complete Vitamin C 30X', brand: 'Garnier', segment: 'Bình dân',
    category: 'Chăm sóc da', routineStep: 'Tinh chất/Serum', origin: 'Pháp', estDays: 60,
    skinTypes: ['Da dầu', 'Da hỗn hợp', 'Da khô'], actives: ['Vitamin C', 'Niacinamide', 'BHA/Salicylic Acid'],
    concerns: ['thâm sạm', 'chống lão hóa'], rating: 4.7, reviewCount: 289, shape: 'dropper', bottleColor: '#E59A24',
    benefits: 'Làm mờ vết thâm mụn nhanh chóng, dưỡng sáng và đều màu da rạng rỡ.',
    ingredients: 'Aqua, Glycerin, 3-O-Ethyl Ascorbic Acid (Vitamin C), Niacinamide, Salicylic Acid, Citrus Limon Fruit Extract.',
    variants: [
      { id: 'p3-v1', label: '30ml', ml: 30, price: 249000, originalPrice: 310000, stock: 40 },
      { id: 'p3-v2', label: '50ml', ml: 50, price: 349000, originalPrice: 420000, stock: 15 }
    ],
    reviews: [{ user: 'Minh Thư', skinType: 'Da hỗn hợp', date: '15/11/2026', rating: 5, comment: 'Thấm nhanh, dùng 3 tuần thấy vết thâm mờ rõ rệt.' }]
  },
  {
    id: 'p4', imageUrl: 'images/p4.jpg', name: 'Sữa Dưỡng Ẩm CeraVe Daily Moisturizing Lotion', brand: 'CeraVe', segment: 'Bình dân',
    category: 'Chăm sóc da', routineStep: 'Dưỡng ẩm', origin: 'Mỹ', estDays: 90,
    skinTypes: ['Da khô', 'Da nhạy cảm', 'Da hỗn hợp', 'Da mụn'], actives: ['Hyaluronic Acid'],
    concerns: ['cấp ẩm', 'mụn'], rating: 4.8, reviewCount: 410, shape: 'pump', bottleColor: '#3B6998',
    benefits: 'Cấp ẩm suốt 24 giờ với công nghệ MVE, kết cấu mỏng nhẹ không gây bít tắc lỗ chân lông.',
    ingredients: 'Aqua, Glycerin, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid.',
    variants: [
      { id: 'p4-v1', label: '236ml', ml: 236, price: 285000, originalPrice: 340000, stock: 29 },
      { id: 'p4-v2', label: '473ml', ml: 473, price: 435000, originalPrice: 510000, stock: 14 }
    ],
    reviews: [{ user: 'Lan Phương', skinType: 'Da khô', date: '19/11/2026', rating: 5, comment: 'Da nhạy cảm dùng rất êm, ẩm mượt cả ngày.' }]
  },
  {
    id: 'p5', imageUrl: 'images/p5.jpg', name: "Kem Chống Nắng L'Oréal UV Defender Invisible Fluid", brand: "L'Oréal", segment: 'Bình dân',
    category: 'Chống nắng', routineStep: 'Chống nắng', origin: 'Pháp', estDays: 45,
    skinTypes: ['Da dầu', 'Da hỗn hợp', 'Da nhạy cảm', 'Da mụn'], actives: ['Hyaluronic Acid', 'Niacinamide'],
    concerns: ['thâm sạm', 'mụn', 'cấp ẩm', 'chống lão hóa'], rating: 4.8, reviewCount: 390, shape: 'tube', bottleColor: '#D9534F',
    benefits: 'Chỉ số SPF50+ PA++++ bảo vệ phổ rộng, kết cấu sữa lỏng thấm tức thì không để lại vệt trắng.',
    ingredients: 'Aqua, Alcohol Denat., Ethylhexyl Salicylate, Ethylhexyl Triazone, Niacinamide, Sodium Hyaluronate.',
    variants: [
      { id: 'p5-v1', label: '50ml', ml: 50, price: 279000, originalPrice: 349000, stock: 45 },
      { id: 'p5-v2', label: '30ml', ml: 30, price: 199000, originalPrice: 249000, stock: 22 }
    ],
    reviews: [{ user: 'Khánh Linh', skinType: 'Da dầu', date: '24/11/2026', rating: 5, comment: 'Ráo mặt cực nhanh, không bị cay mắt.' }]
  },
  {
    id: 'p6', imageUrl: 'images/p6.jpg', name: 'Son Kem Lì Maybelline SuperStay Vinyl Ink', brand: 'Maybelline', segment: 'Bình dân',
    category: 'Trang điểm', routineStep: 'Trang điểm', origin: 'Mỹ', estDays: 120,
    skinTypes: ['Da dầu', 'Da khô', 'Da hỗn hợp', 'Da nhạy cảm'], actives: [],
    concerns: [], rating: 4.7, reviewCount: 276, shape: 'lipstick', bottleColor: '#B84B52',
    benefits: 'Hiệu ứng căng bóng chuẩn vinyl, bền màu lên đến 16 giờ không lem trôi.',
    ingredients: 'Isododecane, Dimethicone, Trimethylsiloxysilicate, Tocopheryl Acetate, Aloe Barbadensis Leaf Extract.',
    variants: [
      { id: 'p6-v1', label: '35 Cheeky (Hồng đất)', color: '#B56368', imageUrl: 'images/p6.jpg', price: 239000, originalPrice: 289000, stock: 20 },
      { id: 'p6-v2', label: '65 Saucy (Đỏ cam đất)', color: '#B84435', imageUrl: 'images/p6_v2.jpg', price: 239000, originalPrice: 289000, stock: 16 },
      { id: 'p6-v3', label: '10 Lippy (Hồng nâu)', color: '#9E4D57', imageUrl: 'images/p6_v3.jpg', price: 239000, originalPrice: 289000, stock: 0 }
    ],
    reviews: [{ user: 'Tú Anh', skinType: 'Da hỗn hợp', date: '20/11/2026', rating: 5, comment: 'Màu 35 Cheeky tôn da cực kỳ, ăn uống nhẹ vẫn giữ màu.' }]
  },
  {
    id: 'p7', imageUrl: 'images/p7.jpg', name: 'Nước Tẩy Trang Simple Kind to Skin Micellar', brand: 'Simple', segment: 'Bình dân',
    category: 'Chăm sóc da', routineStep: 'Làm sạch', origin: 'Pháp', estDays: 60,
    skinTypes: ['Da nhạy cảm', 'Da khô', 'Da dầu', 'Da mụn'], actives: ['Niacinamide'],
    concerns: ['cấp ẩm', 'mụn'], rating: 4.8, reviewCount: 412, shape: 'bottle', bottleColor: '#6EA864',
    benefits: 'Làm sạch lớp trang điểm và bụi bẩn dịu nhẹ, không cồn, không hương liệu cho da nhạy cảm.',
    ingredients: 'Aqua, Hexylene Glycol, Glycerin, Niacinamide, Panthenol, Chamomilla Recutita Flower Extract.',
    variants: [
      { id: 'p7-v1', label: '200ml', ml: 200, price: 159000, originalPrice: 195000, stock: 38 },
      { id: 'p7-v2', label: '400ml', ml: 400, price: 229000, originalPrice: 279000, stock: 25 }
    ],
    reviews: [{ user: 'Mai Anh', skinType: 'Da nhạy cảm', date: '14/11/2026', rating: 5, comment: 'Dùng hằng ngày rất lành tính.' }]
  },
  {
    id: 'p8', imageUrl: 'images/p8_v1.jpg', name: "Son Thỏi L'Oréal Color Riche Intense Volume", brand: "L'Oréal", segment: 'Bình dân',
    category: 'Trang điểm', routineStep: 'Trang điểm', origin: 'Pháp', estDays: 120,
    skinTypes: ['Da khô', 'Da hỗn hợp', 'Da nhạy cảm'], actives: ['Hyaluronic Acid'],
    concerns: [], rating: 4.6, reviewCount: 145, shape: 'lipstick', bottleColor: '#9C2D3B',
    benefits: 'Chất son lì mịn chứa Hyaluronic Acid giúp môi mềm mượt, không lộ rãnh môi.',
    ingredients: 'Dimethicone, Sodium Hyaluronate, Argania Spinosa Kernel Oil, Tocopherol.',
    variants: [
      { id: 'p8-v1', label: '640 Nude Indépendant', color: '#B36A63', imageUrl: 'images/p8_v1.jpg', price: 265000, originalPrice: 320000, stock: 14 },
      { id: 'p8-v2', label: '346 Rouge Determination', color: '#A3202E', imageUrl: 'images/p8.jpg', price: 265000, originalPrice: 320000, stock: 19 }
    ],
    reviews: [{ user: 'Quỳnh Như', skinType: 'Da khô', date: '12/11/2026', rating: 5, comment: 'Vỏ son mảnh sang, chất son nhẹ môi.' }]
  },
  {
    id: 'p9', imageUrl: 'images/p9.jpg', name: 'Gel Rửa Mặt Bioderma Sébium Gel Moussant', brand: 'Bioderma', segment: 'Trung cấp',
    category: 'Chăm sóc da', routineStep: 'Làm sạch', origin: 'Pháp', estDays: 75,
    skinTypes: ['Da dầu', 'Da mụn', 'Da hỗn hợp'], actives: ['BHA/Salicylic Acid'],
    concerns: ['mụn', 'thâm sạm'], rating: 4.9, reviewCount: 380, shape: 'pump', bottleColor: '#2B939D',
    benefits: 'Làm sạch dịu nhẹ và điều tiết bã nhờn với phức hợp Fluidactiv™ giúp giảm nguy cơ bít tắc.',
    ingredients: 'Aqua, Sodium Cocoamphoacetate, Zinc Sulfate, Copper Sulfate, Ginkgo Biloba Leaf Extract.',
    variants: [
      { id: 'p9-v1', label: '200ml', ml: 200, price: 415000, originalPrice: 485000, stock: 27 },
      { id: 'p9-v2', label: '500ml', ml: 500, price: 625000, originalPrice: 730000, stock: 11 }
    ],
    reviews: [{ user: 'Đức Minh', skinType: 'Da mụn', date: '21/11/2026', rating: 5, comment: 'Dùng theo toa bác sĩ da liễu, giảm dầu hẳn.' }]
  },
  {
    id: 'p10', imageUrl: 'images/p10.jpg', name: 'Serum La Roche-Posay Pure Niacinamide 10', brand: 'La Roche-Posay', segment: 'Trung cấp',
    category: 'Chăm sóc da', routineStep: 'Tinh chất/Serum', origin: 'Pháp', estDays: 60,
    skinTypes: ['Da dầu', 'Da mụn', 'Da nhạy cảm', 'Da hỗn hợp'], actives: ['Niacinamide', 'Hyaluronic Acid'],
    concerns: ['thâm sạm', 'mụn', 'cấp ẩm'], rating: 4.9, reviewCount: 295, shape: 'dropper', bottleColor: '#7B4E8D',
    benefits: 'Chứa 10% Niacinamide tinh khiết kết hợp PHE-Resorcinol và HA giúp mờ thâm, phục hồi hàng rào da.',
    ingredients: 'Aqua, Niacinamide (10%), Glycerin, Alcohol Denat., Sodium Hyaluronate.',
    variants: [
      { id: 'p10-v1', label: '30ml', ml: 30, price: 890000, originalPrice: 1050000, stock: 19 },
      { id: 'p10-v2', label: '50ml', ml: 50, price: 1190000, originalPrice: 1380000, stock: 8 }
    ],
    reviews: [{ user: 'Hải Yến', skinType: 'Da nhạy cảm', date: '25/11/2026', rating: 5, comment: 'Đậm đặc nhưng thấm tốt, da sáng đều màu sau 4 tuần.' }]
  },
  {
    id: 'p11', imageUrl: 'images/p11.jpg', name: "Dung Dịch Paula's Choice Skin Perfecting 2% BHA", brand: "Paula's Choice", segment: 'Trung cấp',
    category: 'Chăm sóc da', routineStep: 'Tinh chất/Serum', origin: 'Mỹ', estDays: 90,
    skinTypes: ['Da dầu', 'Da mụn', 'Da hỗn hợp'], actives: ['BHA/Salicylic Acid'],
    concerns: ['mụn', 'thâm sạm'], rating: 4.9, reviewCount: 640, shape: 'bottle', bottleColor: '#2B2B2B',
    benefits: 'Loại bỏ tế bào chết sâu trong lỗ chân lông, làm thông thoáng mụn đầu đen và thu nhỏ lỗ chân lông.',
    ingredients: 'Aqua, Methylpropanediol, Butylene Glycol, Salicylic Acid (2%), Camellia Oleifera (Green Tea) Leaf Extract.',
    variants: [
      { id: 'p11-v1', label: '30ml', ml: 30, price: 350000, originalPrice: 399000, stock: 24 },
      { id: 'p11-v2', label: '118ml', ml: 118, price: 790000, originalPrice: 950000, stock: 16 }
    ],
    reviews: [{ user: 'Gia Bảo', skinType: 'Da mụn', date: '23/11/2026', rating: 5, comment: 'Chân ái cho da mụn ẩn, dùng 2-3 lần/tuần cực sạch.' }]
  },
  {
    id: 'p12', imageUrl: 'images/p12.jpg', name: 'Kem Dưỡng Ẩm Làm Dịu Klairs Midnight Blue Calming', brand: 'Klairs', segment: 'Trung cấp',
    category: 'Chăm sóc da', routineStep: 'Dưỡng ẩm', origin: 'Hàn Quốc', estDays: 60,
    skinTypes: ['Da nhạy cảm', 'Da mụn', 'Da khô', 'Da hỗn hợp'], actives: ['Peptides', 'Hyaluronic Acid'],
    concerns: ['cấp ẩm', 'mụn'], rating: 4.8, reviewCount: 318, shape: 'jar', bottleColor: '#5B7FA6',
    benefits: 'Làm dịu tức thì làn da kích ứng, đỏ rát sau nặn mụn hoặc treatment nhờ Guaiazulene chiết xuất hoa cúc.',
    ingredients: 'Aqua, Butylene Glycol, Glycerin, Sodium Hyaluronate, Guaiazulene, Centella Asiatica Extract, Copper Tripeptide-1.',
    variants: [
      { id: 'p12-v1', label: '30ml', ml: 30, price: 445000, originalPrice: 520000, stock: 22 },
      { id: 'p12-v2', label: '60ml', ml: 60, price: 590000, originalPrice: 680000, stock: 14 }
    ],
    reviews: [{ user: 'Thanh Trúc', skinType: 'Da nhạy cảm', date: '17/11/2026', rating: 5, comment: 'Màu xanh tự nhiên rất dịu, thoa lên mát da tức thì.' }]
  },
  {
    id: 'p13', imageUrl: 'images/p13.jpg', name: 'Tinh Chất Khoáng Phục Hồi Vichy Mineral 89', brand: 'Vichy', segment: 'Trung cấp',
    category: 'Chăm sóc da', routineStep: 'Dưỡng ẩm', origin: 'Pháp', estDays: 60,
    skinTypes: ['Da khô', 'Da nhạy cảm', 'Da hỗn hợp', 'Da dầu'], actives: ['Hyaluronic Acid'],
    concerns: ['cấp ẩm', 'chống lão hóa'], rating: 4.8, reviewCount: 274, shape: 'pump', bottleColor: '#69B3D6',
    benefits: '89% nước khoáng núi lửa Vichy kết hợp Hyaluronic Acid giúp cấp ẩm căng bóng và củng cố đề kháng da.',
    ingredients: 'Aqua, Glycerin, Butylene Glycol, Sodium Hyaluronate, Citric Acid.',
    variants: [
      { id: 'p13-v1', label: '30ml', ml: 30, price: 580000, originalPrice: 680000, stock: 17 },
      { id: 'p13-v2', label: '50ml', ml: 50, price: 760000, originalPrice: 890000, stock: 20 }
    ],
    reviews: [{ user: 'Phương Linh', skinType: 'Da khô', date: '16/11/2026', rating: 5, comment: 'Thấm ráo, hợp làm bước đệm cấp ẩm trước trang điểm.' }]
  },
  {
    id: 'p14', imageUrl: 'images/p14.jpg', name: 'Kem Chống Nắng La Roche-Posay Anthelios UVMune 400', brand: 'La Roche-Posay', segment: 'Trung cấp',
    category: 'Chống nắng', routineStep: 'Chống nắng', origin: 'Pháp', estDays: 45,
    skinTypes: ['Da dầu', 'Da nhạy cảm', 'Da mụn', 'Da hỗn hợp'], actives: [],
    concerns: ['thâm sạm', 'mụn', 'cấp ẩm', 'chống lão hóa'], rating: 4.9, reviewCount: 530, shape: 'tube', bottleColor: '#E68324',
    benefits: 'Màng lọc Mexoryl 400 độc quyền chống tia UVA dài, kháng nước và kiềm dầu bền bỉ.',
    ingredients: 'Aqua, Alcohol Denat., Triethyl Citrate, Silica, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine.',
    variants: [
      { id: 'p14-v1', label: '50ml (Vạch vàng)', ml: 50, price: 465000, originalPrice: 535000, stock: 31 },
      { id: 'p14-v2', label: '50ml (Kiềm dầu vạch xanh)', ml: 50, price: 475000, originalPrice: 545000, stock: 24 }
    ],
    reviews: [{ user: 'Bích Ngọc', skinType: 'Da dầu', date: '26/11/2026', rating: 5, comment: 'Đi biển không hề bị sạm da, kiềm dầu rất ổn.' }]
  },
  {
    id: 'p15', imageUrl: 'images/p15.jpg', name: 'Phấn Nước Klairs Mochi BB Cushion SPF40', brand: 'Klairs', segment: 'Trung cấp',
    category: 'Trang điểm', routineStep: 'Trang điểm', origin: 'Hàn Quốc', estDays: 90,
    skinTypes: ['Da nhạy cảm', 'Da hỗn hợp', 'Da dầu'], actives: ['Niacinamide'],
    concerns: [], rating: 4.7, reviewCount: 162, shape: 'jar', bottleColor: '#E9DFD3',
    benefits: 'Che phủ tự nhiên các vết đỏ và lỗ chân lông mà vẫn thoáng nhẹ cho da nhạy cảm.',
    ingredients: 'Aqua, Cyclopentasiloxane, Titanium Dioxide, Niacinamide, Adenosine.',
    variants: [
      { id: 'p15-v1', label: '#01 Fair Ivory', color: '#F3DFC8', price: 490000, originalPrice: 560000, stock: 12 },
      { id: 'p15-v2', label: '#02 Natural Beige', color: '#E3C29F', price: 490000, originalPrice: 560000, stock: 9 }
    ],
    reviews: [{ user: 'Thu Thảo', skinType: 'Da nhạy cảm', date: '11/11/2026', rating: 5, comment: 'Tệp da tự nhiên, không bị xuống tông cuối ngày.' }]
  },
  {
    id: 'p16', imageUrl: 'images/p16.jpg', name: "Sữa Rửa Mặt Hoa Cúc Kiehl's Calendula Deep Cleansing", brand: "Kiehl's", segment: 'Cao cấp',
    category: 'Chăm sóc da', routineStep: 'Làm sạch', origin: 'Mỹ', estDays: 90,
    skinTypes: ['Da dầu', 'Da hỗn hợp', 'Da nhạy cảm', 'Da mụn'], actives: [],
    concerns: ['mụn', 'cấp ẩm', 'thâm sạm', 'chống lão hóa'], rating: 4.9, reviewCount: 248, shape: 'pump', bottleColor: '#D49E35',
    benefits: 'Chiết xuất hoa cúc Calendula tự nhiên làm sạch sâu nhưng giữ da mềm mịn, dịu mát.',
    ingredients: 'Aqua, Sodium Cocoyl Glycinate, Coco-Betaine, Glycerin, Calendula Officinalis Flower Extract.',
    variants: [
      { id: 'p16-v1', label: '230ml', ml: 230, price: 1050000, originalPrice: 1200000, stock: 15 },
      { id: 'p16-v2', label: '500ml', ml: 500, price: 1680000, originalPrice: 1900000, stock: 7 }
    ],
    reviews: [{ user: 'Kiều Oanh', skinType: 'Da hỗn hợp', date: '20/11/2026', rating: 5, comment: 'Mùi hoa cúc rất thư giãn, bọt mịn êm.' }]
  },
  {
    id: 'p17', imageUrl: 'images/p17.jpg', name: 'Tinh Chất Estée Lauder Advanced Night Repair', brand: 'Estée Lauder', segment: 'Cao cấp',
    category: 'Chăm sóc da', routineStep: 'Tinh chất/Serum', origin: 'Mỹ', estDays: 75,
    skinTypes: ['Da khô', 'Da hỗn hợp', 'Da nhạy cảm', 'Da dầu'], actives: ['Hyaluronic Acid', 'Peptides', 'Retinol'],
    concerns: ['chống lão hóa', 'cấp ẩm', 'thâm sạm'], rating: 5.0, reviewCount: 412, shape: 'dropper', bottleColor: '#6E3F1D',
    benefits: 'Công nghệ Chronolux™ Power Signal kích thích phục hồi tế bào ban đêm, làm mờ nếp nhăn và căng bóng da.',
    ingredients: 'Aqua, Bifida Ferment Lysate, Propanediol, Tripeptide-32, Sodium Hyaluronate, Retinyl Palmitate.',
    variants: [
      { id: 'p17-v1', label: '30ml', ml: 30, price: 2150000, originalPrice: 2500000, stock: 14 },
      { id: 'p17-v2', label: '50ml', ml: 50, price: 2850000, originalPrice: 3300000, stock: 10 }
    ],
    reviews: [{ user: 'Ngọc Diệp', skinType: 'Da khô', date: '27/11/2026', rating: 5, comment: 'Sáng ngủ dậy thấy da căng mướt rạng rỡ rõ rệt.' }]
  },
  {
    id: 'p18', imageUrl: 'images/p18.jpg', name: "Kem Dưỡng Ẩm Kiehl's Ultra Facial Cream", brand: "Kiehl's", segment: 'Cao cấp',
    category: 'Chăm sóc da', routineStep: 'Dưỡng ẩm', origin: 'Mỹ', estDays: 75,
    skinTypes: ['Da khô', 'Da hỗn hợp', 'Da nhạy cảm', 'Da dầu'], actives: ['Hyaluronic Acid'],
    concerns: ['cấp ẩm', 'chống lão hóa', 'mụn'], rating: 4.9, reviewCount: 310, shape: 'jar', bottleColor: '#EAE4DA',
    benefits: 'Đạm Glycoprotein từ băng Nam Cực kết hợp Squalane cấp ẩm sâu 24h, phục hồi da thiếu ẩm.',
    ingredients: 'Aqua, Glycerin, Squalane, Pseudoalteromonas Ferment Extract, Sodium Hyaluronate.',
    variants: [
      { id: 'p18-v1', label: '50ml', ml: 50, price: 1150000, originalPrice: 1320000, stock: 18 },
      { id: 'p18-v2', label: '125ml', ml: 125, price: 1950000, originalPrice: 2250000, stock: 6 }
    ],
    reviews: [{ user: 'Tâm Đan', skinType: 'Da khô', date: '18/11/2026', rating: 5, comment: 'Dưỡng ẩm đỉnh cao nhưng không hề nhờn dính.' }]
  },
  {
    id: 'p19', imageUrl: 'images/p19.jpg', name: 'Kem Chống Nắng Nâng Tông Shu Uemura Block:Booster', brand: 'Shu Uemura', segment: 'Cao cấp',
    category: 'Chống nắng', routineStep: 'Chống nắng', origin: 'Nhật Bản', estDays: 50,
    skinTypes: ['Da dầu', 'Da khô', 'Da hỗn hợp', 'Da nhạy cảm'], actives: ['Hyaluronic Acid', 'Vitamin C'],
    concerns: ['thâm sạm', 'cấp ẩm', 'chống lão hóa', 'mụn'], rating: 4.9, reviewCount: 164, shape: 'tube', bottleColor: '#D6B89C',
    benefits: 'Kem lót chống nắng SPF50+ PA+++ giúp bảo vệ khỏi tia UV, bụi mịn và làm đều màu da mượt mà.',
    ingredients: 'Aqua, Ethylhexyl Methoxycinnamate, Glycerin, Titanium Dioxide, Ascorbyl Glucoside.',
    variants: [
      { id: 'p19-v1', label: '30ml (Fresh Pink)', ml: 30, color: '#F3D1CE', price: 1280000, originalPrice: 1450000, stock: 11 },
      { id: 'p19-v2', label: '30ml (Natural Beige)', ml: 30, color: '#E8C5A5', price: 1280000, originalPrice: 1450000, stock: 9 }
    ],
    reviews: [{ user: 'Minh Châu', skinType: 'Da hỗn hợp', date: '22/11/2026', rating: 5, comment: 'Thay thế kem lót trang điểm cực đẹp, da sáng hồng tự nhiên.' }]
  },
  {
    id: 'p20', imageUrl: 'images/p20.jpg', name: 'Son Thỏi Lì Cao Cấp YSL Rouge Pur Couture The Slim', brand: 'YSL Beauty', segment: 'Cao cấp',
    category: 'Trang điểm', routineStep: 'Trang điểm', origin: 'Pháp', estDays: 150,
    skinTypes: ['Da khô', 'Da hỗn hợp', 'Da nhạy cảm'], actives: [],
    concerns: [], rating: 4.9, reviewCount: 225, shape: 'lipstick', bottleColor: '#C59B49',
    benefits: 'Thiết kế thân vàng đen sang trọng, đầu son vuông dễ viền môi sắc nét, chất lì mịn như nhung.',
    ingredients: 'Dimethicone, Hydrogenated Polyisobutene, Simmondsia Chinensis Seed Oil.',
    variants: [
      { id: 'p20-v1', label: '21 Rouge Paradoxe', color: '#B81D2B', imageUrl: 'images/p20.jpg', price: 1190000, originalPrice: 1350000, stock: 12 },
      { id: 'p20-v2', label: '1966 Rouge Libre', color: '#9E2B25', imageUrl: 'images/p20_v2.jpg', price: 1190000, originalPrice: 1350000, stock: 8 },
      { id: 'p20-v3', label: '302 Brown No Way Back', color: '#8C433B', imageUrl: 'images/p20_v3.jpg', price: 1190000, originalPrice: 1350000, stock: 5 }
    ],
    reviews: [{ user: 'Bảo Ngọc', skinType: 'Da khô', date: '28/11/2026', rating: 5, comment: 'Màu 21 đỏ thuần sang chảnh, đánh lên sáng răng hẳn.' }]
  },
  {
    id: 'p21', imageUrl: 'images/p21.jpg', name: 'Son Dưỡng Có Màu Dior Addict Lip Glow', brand: 'Dior Beauty', segment: 'Cao cấp',
    category: 'Trang điểm', routineStep: 'Trang điểm', origin: 'Pháp', estDays: 120,
    skinTypes: ['Da khô', 'Da nhạy cảm', 'Da hỗn hợp'], actives: [],
    concerns: [], rating: 5.0, reviewCount: 390, shape: 'lipstick', bottleColor: '#E8B8C0',
    benefits: '97% thành phần tự nhiên chiết xuất dầu anh đào giúp dưỡng ẩm môi 24h với sắc hồng ửng tự nhiên.',
    ingredients: 'Polyglyceryl-2 Triisostearate, Helianthus Annuus Seed Oil, Prunus Avium Seed Oil.',
    variants: [
      { id: 'p21-v1', label: '001 Pink', color: '#EE9FB0', imageUrl: 'images/p21.jpg', price: 1080000, originalPrice: 1200000, stock: 16 },
      { id: 'p21-v2', label: '004 Coral', color: '#E87C68', imageUrl: 'images/p21_v2.jpg', price: 1080000, originalPrice: 1200000, stock: 10 },
      { id: 'p21-v3', label: '012 Rosewood', color: '#BA6D75', imageUrl: 'images/p21_v3.jpg', price: 1080000, originalPrice: 1200000, stock: 7 }
    ],
    reviews: [{ user: 'Khả Hân', skinType: 'Da nhạy cảm', date: '26/11/2026', rating: 5, comment: 'Son dưỡng quốc dân, màu 012 Rosewood đẹp dịu dàng.' }]
  },
  {
    id: 'p22', imageUrl: 'images/p22.jpg', name: 'Tinh Chất Trẻ Hóa Lancôme Advanced Génifique', brand: 'Lancôme', segment: 'Cao cấp',
    category: 'Chăm sóc da', routineStep: 'Tinh chất/Serum', origin: 'Pháp', estDays: 75,
    skinTypes: ['Da khô', 'Da hỗn hợp', 'Da nhạy cảm', 'Da dầu'], actives: ['Hyaluronic Acid', 'Vitamin C', 'Peptides'],
    concerns: ['chống lão hóa', 'thâm sạm', 'cấp ẩm'], rating: 4.9, reviewCount: 305, shape: 'dropper', bottleColor: '#232023',
    benefits: '7 phức hợp Pre & Probiotics giúp củng cố hệ vi sinh, mang lại làn da săn chắc và rạng rỡ.',
    ingredients: 'Aqua, Bifida Ferment Lysate, Glycerin, Ascorbyl Glucoside, Sodium Hyaluronate.',
    variants: [
      { id: 'p22-v1', label: '30ml', ml: 30, price: 2450000, originalPrice: 2850000, stock: 11 },
      { id: 'p22-v2', label: '50ml', ml: 50, price: 3250000, originalPrice: 3750000, stock: 6 }
    ],
    reviews: [{ user: 'Thanh Hà', skinType: 'Da hỗn hợp', date: '24/11/2026', rating: 5, comment: 'Thấm nhanh không nhờn, da mịn màng khỏe hơn hẳn.' }]
  }
];

const INITIAL_BATCHES = [
  { id: 'b1', code: 'LOT-CC-2601', productId: 'p1', variantLabel: '140ml', qty: 34, mfg: '2025-06-15', exp: '2027-06-15', flashSale: false },
  { id: 'b2', code: 'LOT-GN-2512', productId: 'p3', variantLabel: '30ml', qty: 18, mfg: '2024-12-20', exp: '2026-12-18', flashSale: true },
  { id: 'b3', code: 'LOT-LR-2511', productId: 'p10', variantLabel: '30ml', qty: 9, mfg: '2024-12-10', exp: '2026-12-12', flashSale: true },
  { id: 'b4', code: 'LOT-KL-2603', productId: 'p12', variantLabel: '30ml', qty: 22, mfg: '2025-08-01', exp: '2027-08-01', flashSale: false },
  { id: 'b5', code: 'LOT-EL-2604', productId: 'p17', variantLabel: '50ml', qty: 10, mfg: '2025-09-10', exp: '2028-09-10', flashSale: false },
  { id: 'b6', code: 'LOT-DR-2512', productId: 'p21', variantLabel: '001 Pink', qty: 6, mfg: '2024-12-22', exp: '2026-12-22', flashSale: false },
  { id: 'b7', code: 'LOT-SHU-2605', productId: 'p19', variantLabel: '30ml (Fresh Pink)', qty: 11, mfg: '2025-10-05', exp: '2027-10-05', flashSale: false },
  { id: 'b8', code: 'LOT-YSL-2602', productId: 'p20', variantLabel: '21 Rouge Paradoxe', qty: 12, mfg: '2025-04-12', exp: '2028-04-12', flashSale: false }
];

const INITIAL_ORDERS = [
  {
    id: 'DH-261101', customer: 'Nguyễn Minh Anh', customerEmail: 'khachhang@leclat.vn', phone: '0908123456', address: '128 Nguyễn Huệ, Q.1, TP.HCM',
    date: '25/11/2026', payment: 'Chuyển khoản / Ví điện tử', status: 'Hoàn thành', discount: 200000, total: 3730000,
    items: [
      { productId: 'p17', name: 'Tinh Chất Estée Lauder Advanced Night Repair', brand: 'Estée Lauder', segment: 'Cao cấp', variantLabel: '50ml', qty: 1, price: 2850000 },
      { productId: 'p21', name: 'Son Dưỡng Dior Addict Lip Glow', brand: 'Dior Beauty', segment: 'Cao cấp', variantLabel: '001 Pink', qty: 1, price: 1080000 }
    ]
  },
  {
    id: 'DH-261102', customer: 'Trần Gia Huy', customerEmail: 'giahuy@gmail.com', phone: '0912345678', address: '45 Lý Thường Kiệt, Hà Nội',
    date: '27/11/2026', payment: 'COD', status: 'Đang giao', discount: 203250, total: 1151750,
    items: [
      { productId: 'p10', name: 'Serum La Roche-Posay Pure Niacinamide 10', brand: 'La Roche-Posay', segment: 'Trung cấp', variantLabel: '30ml', qty: 1, price: 890000 },
      { productId: 'p14', name: 'Kem Chống Nắng La Roche-Posay Anthelios UVMune 400', brand: 'La Roche-Posay', segment: 'Trung cấp', variantLabel: '50ml (Vạch vàng)', qty: 1, price: 465000 }
    ]
  },
  {
    id: 'DH-261103', customer: 'Lê Thảo Nguyên', customerEmail: 'thaonguyen@gmail.com', phone: '0933889900', address: '19 Phan Xích Long, Phú Nhuận, TP.HCM',
    date: '28/11/2026', payment: 'COD', status: 'Chờ xác nhận', discount: 109350, total: 619650,
    items: [
      { productId: 'p1', name: 'Gel Rửa Mặt Bí Đao Cocoon', brand: 'Cocoon', segment: 'Bình dân', variantLabel: '140ml', qty: 1, price: 195000 },
      { productId: 'p3', name: 'Tinh Chất Garnier Bright Complete Vitamin C 30X', brand: 'Garnier', segment: 'Bình dân', variantLabel: '30ml', qty: 1, price: 249000 },
      { productId: 'p4', name: 'Sữa Dưỡng Ẩm CeraVe Daily Moisturizing Lotion', brand: 'CeraVe', segment: 'Bình dân', variantLabel: '236ml', qty: 1, price: 285000 }
    ]
  }
];

const INITIAL_VOUCHERS = [
  { code: 'BEAUTY15', type: 'percent', value: 15, minOrder: 500000, segment: 'Tất cả', active: true },
  { code: 'LUXURY200', type: 'fixed', value: 200000, minOrder: 2000000, segment: 'Cao cấp', active: true }
];

const INITIAL_FLASH_SALES = [
  { id: 'fs1', productId: 'p3', discountPct: 40, label: 'Xả lô cận date', endDate: '2026-12-18', active: true },
  { id: 'fs2', productId: 'p10', discountPct: 40, label: 'Xả lô cận date', endDate: '2026-12-12', active: true }
];

// =========================================================================
// 2. APPLICATION STATE & HELPERS
// =========================================================================
const state = {
  view: 'storefront',
  adminTab: 'overview',
  users: JSON.parse(JSON.stringify(INITIAL_USERS)),
  currentUser: null,
  products: JSON.parse(JSON.stringify(INITIAL_PRODUCTS)),
  batches: JSON.parse(JSON.stringify(INITIAL_BATCHES)),
  orders: JSON.parse(JSON.stringify(INITIAL_ORDERS)),
  vouchers: JSON.parse(JSON.stringify(INITIAL_VOUCHERS)),
  flashSales: JSON.parse(JSON.stringify(INITIAL_FLASH_SALES)),
  tempUploadedImage: '', 
  cartsByUser: {}, // { [emailOrGuest]: cartItem[] }
  wishlistsByUser: {}, // { [emailOrGuest]: productId[] }
  notificationsByUser: {}, // { [emailOrGuest]: notif[] }
  sheetWebhookUrl: '',
  geminiApiKey: '',
  recentlyViewed: [], // max 6 productId[]
  cardSelectedVariant: {}, // { [productId]: variantId }
  pendingAfterLogin: null,
  compareIds: [], // max 3 productId[]
  appliedCoupon: null,
  pendingOrderRef: '',
  filters: {
    search: '', category: 'Tất cả', segment: 'Tất cả', maxPrice: 3500000,
    brand: 'Tất cả', origins: [], skinTypes: [], actives: [], sort: 'featured'
  },
  routine: { skinType: 'Da dầu', concern: 'mụn', budget: 'Trung cấp', recommended: [] },
  filterNearExpiryOnly: false,
  revenueChart: null
};

const fmtPrice = (n) => Number(n || 0).toLocaleString('vi-VN') + 'đ';
function isAdmin() { return Boolean(state.currentUser && state.currentUser.role === 'admin'); }

function hasPurchasedProduct(productId) {
  if (!state.currentUser) return false;
  if (isAdmin()) return true;
  const emailLower = state.currentUser.email.toLowerCase();
  return state.orders.some(o =>
    o.status !== 'Đã hủy' &&
    ((o.customerEmail || '').toLowerCase() === emailLower || o.customer === state.currentUser.name) &&
    Array.isArray(o.items) &&
    o.items.some(it => it.productId === productId)
  );
}


function getActiveUserKey() {
  return state.currentUser ? state.currentUser.email.toLowerCase() : 'guest';
}

function getUserCart(key = getActiveUserKey()) {
  if (!state.cartsByUser[key]) state.cartsByUser[key] = [];
  return state.cartsByUser[key];
}

function setUserCart(items, key = getActiveUserKey()) {
  state.cartsByUser[key] = items;
}

function getUserWishlist(key = getActiveUserKey()) {
  if (!state.wishlistsByUser[key]) state.wishlistsByUser[key] = [];
  return state.wishlistsByUser[key];
}

function getUserNotifications(key = getActiveUserKey()) {
  if (!state.notificationsByUser[key]) state.notificationsByUser[key] = [];
  return state.notificationsByUser[key];
}

function nowFormatted() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}


function syncOrderToGoogleSheet(orderObj) {
  const url = (state.sheetWebhookUrl || '').trim();
  if (!url || !url.startsWith('https://')) return;
  const payload = {
    secret: SHEET_SECRET,
    sheetType: 'ORDER',
    order: {
      timestamp: nowFormatted(),
      id: orderObj.id,
      customer: orderObj.customer,
      customerEmail: orderObj.customerEmail || '',
      phone: orderObj.phone,
      address: orderObj.address,
      itemsSummary: orderObj.items.map(i => `${i.name} (${i.variantLabel}) x${i.qty}`).join('; '),
      payment: orderObj.payment,
      giftWrap: Boolean(orderObj.giftWrap),
      giftNote: orderObj.giftNote || '',
      total: orderObj.total,
      status: orderObj.status
    }
  };
  try {
    fetch(url, {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  } catch (e) {}
}

function trackRecentlyViewed(pid) {
  state.recentlyViewed = [pid, ...state.recentlyViewed.filter(x => x !== pid)].slice(0, 6);
  saveAppState();
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const sec = document.getElementById('recentlyViewedSection');
  const grid = document.getElementById('recentlyViewedGrid');
  if (!sec || !grid) return;
  const items = state.recentlyViewed.map(id => state.products.find(p => p.id === id)).filter(Boolean);
  if (!items.length) { sec.classList.add('hidden'); return; }
  sec.classList.remove('hidden');
  grid.innerHTML = items.map(p => {
    const eff = getEffectivePrice(p, p.variants[0]);
    return `
      <div data-rv-pid="${p.id}" class="rv-card cursor-pointer bg-white rounded-2xl border border-cream-200 p-2.5 hover:border-gold-400 transition-all">
        <div class="aspect-square rounded-xl overflow-hidden bg-cream-50 mb-2">${renderProductSVG(p, p.variants[0].color || p.bottleColor)}</div>
        <div class="text-[10px] font-semibold text-gold-700 uppercase truncate">${p.brand}</div>
        <div class="text-xs font-semibold text-espresso-900 line-clamp-1">${p.name}</div>
        <div class="text-xs font-bold text-espresso-900 mt-0.5">${fmtPrice(eff.price)}</div>
      </div>`;
  }).join('');
  grid.querySelectorAll('.rv-card').forEach(el => el.addEventListener('click', () => openProductModal(el.dataset.rvPid)));
}

async function handleChatbotQuery(text) {
  const box = document.getElementById('chatbotMessages');
  const q = normalizeVN(text.trim());
  box.innerHTML += `<div class="ml-auto max-w-[85%] p-2.5 rounded-2xl rounded-tr-sm bg-espresso-900 text-cream-50">${escapeHtml(text)}</div>`;
  box.scrollTop = box.scrollHeight;

  // If user configured a Gemini API Key, call Gemini 2.5 Flash directly
  const apiKey = (state.geminiApiKey || '').trim();
  if (apiKey) {
    const typingId = 'ai-typing-' + Date.now();
    box.innerHTML += `<div id="${typingId}" class="max-w-[85%] p-2.5 rounded-2xl rounded-tl-sm bg-white border border-cream-200 text-espresso-500 italic">AI đang tư vấn...</div>`;
    box.scrollTop = box.scrollHeight;
    try {
      const catalogSummary = state.products.map(p => `- ${p.name} (${p.brand}, ${p.segment}, ${fmtPrice(getEffectivePrice(p, p.variants[0]).price)}, da: ${p.skinTypes.join('/')}, hoạt chất: ${p.actives.join('/') || 'cơ bản'})`).join('\n');
      const voucherSummary = state.vouchers.filter(v => v.active).map(v => `${v.code} giảm ${v.type === 'percent' ? v.value + '%' : fmtPrice(v.value)} đơn từ ${fmtPrice(v.minOrder)}`).join('; ');
      const prompt = `Bạn là chuyên gia tư vấn mỹ phẩm của L'Éclat Beauté. Trả lời ngắn gọn, thân thiện bằng tiếng Việt (tối đa 4 câu), chỉ gợi ý sản phẩm có trong danh sách sau:\n${catalogSummary}\nMã giảm giá: ${voucherSummary}\nCâu hỏi khách hàng: ${text}`;
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await res.json();
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      const typingEl = document.getElementById(typingId);
      if (typingEl) typingEl.remove();
      if (aiText) {
        const safeHtml = escapeHtml(aiText).replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        box.innerHTML += `<div class="max-w-[92%] p-3 rounded-2xl rounded-tl-sm bg-white border border-gold-300 text-espresso-800 leading-relaxed"><div class="text-[10px] font-bold text-gold-700 mb-1">✨ Gemini AI</div>${safeHtml}</div>`;
        box.scrollTop = box.scrollHeight;
        return;
      }
    } catch (e) {
      const typingEl = document.getElementById(typingId);
      if (typingEl) typingEl.remove();
    }
  }

  // Built-in Smart Cosmetics Advisor (no API key required)
  let replyHtml = '';
  if (q.includes('ma') || q.includes('voucher') || q.includes('giam gia') || q.includes('sale')) {
    const activeV = state.vouchers.filter(v => v.active);
    replyHtml = `<div class="font-semibold text-espresso-900 mb-1">Các mã ưu đãi đang mở hôm nay:</div>` +
      activeV.map(v => `<div>• <strong class="font-mono text-gold-700">${v.code}</strong>: Giảm ${v.type === 'percent' ? v.value + '%' : fmtPrice(v.value)} (đơn từ ${fmtPrice(v.minOrder)}, ${v.segment})</div>`).join('');
  } else {
    let maxBudget = Infinity;
    if (q.includes('300k')) maxBudget = 300000;
    else if (q.includes('500k')) maxBudget = 500000;
    else if (q.includes('1tr') || q.includes('1 trieu')) maxBudget = 1000000;

    let matches = state.products.filter(p => {
      const price = getEffectivePrice(p, p.variants[0]).price;
      if (price > maxBudget) return false;
      if ((q.includes('high-end') || q.includes('cao cap')) && p.segment !== 'Cao cấp') return false;
      if (q.includes('binh dan') && p.segment !== 'Bình dân') return false;
      if (q.includes('son') && !p.name.toLowerCase().includes('son')) return false;
      if (q.includes('chong nang') && p.category !== 'Chống nắng') return false;
      if (q.includes('serum') && p.routineStep !== 'Tinh chất/Serum') return false;
      if (q.includes('rua mat') && p.routineStep !== 'Làm sạch') return false;
      if (q.includes('niacinamide') && !p.actives.includes('Niacinamide')) return false;
      if (q.includes('bha') && !p.actives.includes('BHA/Salicylic Acid')) return false;
      if (q.includes('retinol') && !p.actives.includes('Retinol')) return false;
      if (q.includes('vitamin c') && !p.actives.includes('Vitamin C')) return false;
      if (q.includes('da dau') && !p.skinTypes.includes('Da dầu')) return false;
      if (q.includes('da mun') && !p.skinTypes.includes('Da mụn')) return false;
      if (q.includes('da kho') && !p.skinTypes.includes('Da khô')) return false;
      if (q.includes('nhay cam') && !p.skinTypes.includes('Da nhạy cảm')) return false;
      return true;
    }).slice(0, 3);

    if (!matches.length) matches = state.products.slice(0, 3);
    replyHtml = `<div class="font-semibold text-espresso-900 mb-1.5">Gợi ý phù hợp nhất cho bạn:</div>` +
      matches.map(p => {
        const eff = getEffectivePrice(p, p.variants[0]);
        return `
          <div class="flex items-center justify-between gap-2 py-1.5 border-t border-cream-100">
            <div class="min-w-0">
              <div class="font-semibold text-espresso-900 truncate">${escapeHtml(p.name)}</div>
              <div class="text-[11px] text-gold-700 font-bold">${fmtPrice(eff.price)} · ${escapeHtml(p.brand)}</div>
            </div>
            <button data-chat-add="${p.id}" class="px-2.5 py-1 rounded-full bg-espresso-900 text-cream-50 text-[10px] font-semibold shrink-0 hover:bg-gold-600">+ Giỏ</button>
          </div>`;
      }).join('');
  }

  box.innerHTML += `<div class="max-w-[92%] p-3 rounded-2xl rounded-tl-sm bg-white border border-cream-200 text-espresso-800">${replyHtml}</div>`;
  box.scrollTop = box.scrollHeight;
  box.querySelectorAll('[data-chat-add]').forEach(btn => {
    btn.onclick = () => {
      const p = state.products.find(x => x.id === btn.dataset.chatAdd);
      if (p) addToCart(p.id, p.variants[0].id, 1);
    };
  });
}

function syncUserToGoogleSheet(userObj, action = 'LOGIN') {
  const url = (state.sheetWebhookUrl || '').trim();
  if (!url || !url.startsWith('https://')) return;
  const key = userObj.email.toLowerCase();
  const payload = {
    secret: SHEET_SECRET,
    action,
    timestamp: nowFormatted(),
    id: userObj.id,
    name: userObj.name,
    email: userObj.email,
    phone: userObj.phone || '',
    role: userObj.role,
    provider: userObj.provider || 'Email',
    wishlistCount: getUserWishlist(key).length
  };
  try {
    fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  } catch (e) {}
}


function daysUntilExpiry(expStr) {
  const exp = new Date(expStr + 'T00:00:00');
  return Math.ceil((exp - getToday()) / (1000 * 60 * 60 * 24));
}

function getEffectivePrice(product, variant) {
  const fs = state.flashSales.find(x => x.productId === product.id && x.active && daysUntilExpiry(x.endDate) >= 0);
  if (fs) {
    const mult = Math.max(0.1, (100 - Number(fs.discountPct || 40)) / 100);
    return { price: Math.round(variant.price * mult), isFlashSale: true, discountPct: fs.discountPct, exp: fs.endDate, label: fs.label };
  }
  return { price: variant.price, isFlashSale: false, discountPct: 0, exp: null, label: '' };
}

function getUserLoyalty(user) {
  if (!user) return { points: 0, tier: 'Khách vãng lai', discountPct: 0, nextTier: 'Bạc', nextPts: 100 };
  const spent = state.orders
    .filter(o => o.status === 'Hoàn thành' && (o.customerEmail || '').toLowerCase() === (user.email || '').toLowerCase())
    .reduce((s, o) => s + o.total, 0);
  const points = Math.floor(spent / 10000) + (user.bonusPoints || 0);
  if (points >= 600) return { points, tier: 'VIP Platinum', discountPct: 5, nextTier: 'Tối đa', nextPts: 600 };
  if (points >= 300) return { points, tier: 'Vàng (Gold)', discountPct: 3, nextTier: 'VIP Platinum', nextPts: 600 };
  if (points >= 100) return { points, tier: 'Bạc (Silver)', discountPct: 0, nextTier: 'Vàng (Gold)', nextPts: 300 };
  return { points, tier: 'Thành viên', discountPct: 0, nextTier: 'Bạc (Silver)', nextPts: 100 };
}

const STORAGE_KEY = 'leclat_beaute_store_v11';
const SHEET_SECRET = 'LECLAT_SYNC_2026';

function saveAppState() {
  try {
    const payload = {
      users: state.users,
      products: state.products,
      batches: state.batches,
      orders: state.orders,
      vouchers: state.vouchers,
      flashSales: state.flashSales,
      cartsByUser: state.cartsByUser,
      wishlistsByUser: state.wishlistsByUser,
      notificationsByUser: state.notificationsByUser,
      sheetWebhookUrl: state.sheetWebhookUrl,
      geminiApiKey: state.geminiApiKey,
      recentlyViewed: state.recentlyViewed
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {}
}

function restoreAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (Array.isArray(data.users) && data.users.length) state.users = data.users;
    if (Array.isArray(data.products) && data.products.length) {
      data.products.forEach(p => {
        if (Array.isArray(p.reviews)) p.reviews.forEach(r => {
          if (Array.isArray(r.media)) r.media = r.media.filter(m => m && typeof m.url === 'string' && !m.url.startsWith('blob:'));
        });
      });
      state.products = data.products;
    }
    if (Array.isArray(data.batches)) state.batches = data.batches;
    if (Array.isArray(data.orders)) state.orders = data.orders;
    if (Array.isArray(data.vouchers)) state.vouchers = data.vouchers;
    if (Array.isArray(data.flashSales)) state.flashSales = data.flashSales;
    if (data.cartsByUser && typeof data.cartsByUser === "object") state.cartsByUser = data.cartsByUser;
    if (data.wishlistsByUser && typeof data.wishlistsByUser === "object") state.wishlistsByUser = data.wishlistsByUser;
    if (data.notificationsByUser && typeof data.notificationsByUser === "object") state.notificationsByUser = data.notificationsByUser;
    if (typeof data.sheetWebhookUrl === "string") state.sheetWebhookUrl = data.sheetWebhookUrl;
    if (typeof data.geminiApiKey === "string") state.geminiApiKey = data.geminiApiKey;
    if (Array.isArray(data.recentlyViewed)) state.recentlyViewed = data.recentlyViewed;
  } catch (e) {}
}

function resetDemoData() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  state.users = JSON.parse(JSON.stringify(INITIAL_USERS));
  state.products = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));
  state.batches = JSON.parse(JSON.stringify(INITIAL_BATCHES));
  state.orders = JSON.parse(JSON.stringify(INITIAL_ORDERS));
  state.vouchers = JSON.parse(JSON.stringify(INITIAL_VOUCHERS));
  state.flashSales = JSON.parse(JSON.stringify(INITIAL_FLASH_SALES));
  state.cartsByUser = {};
  state.wishlistsByUser = {};
  state.notificationsByUser = {};
  state.appliedCoupon = null;
  populateFilterOptions();
  renderFlashSaleSection();
  renderCatalog();
  renderRecentlyViewed();
  updateCartUI();
  updateWishlistBadge();
  updateNotifBadge();
  renderAdminView();
  showToast('Đã khôi phục toàn bộ dữ liệu mẫu ban đầu.');
}

function saveSession() {
  try {
    if (state.currentUser) localStorage.setItem('leclat_user', JSON.stringify(state.currentUser));
    else localStorage.removeItem('leclat_user');
  } catch (e) {}
}

function restoreSession() {
  try {
    const raw = localStorage.getItem('leclat_user');
    if (raw) state.currentUser = JSON.parse(raw);
  } catch (e) {}
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  const bg = type === 'error' ? 'bg-red-700 text-white' : 'bg-espresso-900 text-cream-50 border border-gold-500/40';
  el.className = `pointer-events-auto px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium flex items-center gap-2 fade-in ${bg}`;
  el.innerHTML = `<span>${escapeHtml(msg)}</span>`;
  container.appendChild(el);
  setTimeout(() => { el.remove(); }, 3400);
}

function copyTextFallback(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('Đã sao chép: ' + text)).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast('Đã sao chép: ' + text); } catch (e) {}
      ta.remove();
    });
  } else {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast('Đã sao chép: ' + text); } catch (e) {}
    ta.remove();
  }
}

function generateQRSVG(seedStr) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) hash = ((hash << 5) - hash + seedStr.charCodeAt(i)) | 0;
  let cells = '';
  const size = 15;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inFinder = (r < 4 && c < 4) || (r < 4 && c >= size - 4) || (r >= size - 4 && c < 4);
      let fill = false;
      if (inFinder) {
        const lr = r >= size - 4 ? r - (size - 4) : r;
        const lc = c >= size - 4 ? c - (size - 4) : c;
        fill = (lr === 0 || lr === 3 || lc === 0 || lc === 3 || (lr >= 1 && lr <= 2 && lc >= 1 && lc <= 2 && !(lr === 1 && lc === 2)));
      } else {
        fill = (((hash >> ((r * 3 + c * 5) % 24)) ^ (r * 7 + c * 11)) & 1) === 1;
      }
      if (fill) cells += `<rect x="${c * 6 + 5}" y="${r * 6 + 5}" width="5.5" height="5.5" fill="#2C1E16"/>`;
    }
  }
  return `<svg viewBox="0 0 100 100" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" fill="#FFFFFF"/>${cells}</svg>`;
}

function downloadCSV(filename, rows) {
  const csvContent = '\uFEFF' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// =========================================================================
// 3. AUTH UI & ROLE-BASED ACCESS CONTROL
// =========================================================================
function updateAuthUI() {
  const adminBtn = document.getElementById('adminToggleBtn');
  const mobileAdminBtn = document.getElementById('mobileAdminBtn');
  const accLabel = document.getElementById('accountBtnLabel');
  const modalGoAdminBtn = document.getElementById('modalGoAdminBtn');

  if (state.currentUser) {
    accLabel.textContent = isAdmin() ? 'Admin' : state.currentUser.name.split(' ').slice(-1)[0];
  } else {
    accLabel.textContent = 'Đăng nhập';
  }

  if (isAdmin()) {
    adminBtn.classList.remove('hidden'); adminBtn.classList.add('hidden', 'sm:inline-flex');
    mobileAdminBtn.classList.remove('hidden');
    modalGoAdminBtn.classList.remove('hidden');
  } else {
    adminBtn.classList.add('hidden'); adminBtn.classList.remove('sm:inline-flex');
    mobileAdminBtn.classList.add('hidden');
    modalGoAdminBtn.classList.add('hidden');
    if (state.view === 'admin') switchView('storefront');
  }
  updateCartUI();
}

function setAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('loginForm').classList.toggle('hidden', !isLogin);
  document.getElementById('registerForm').classList.toggle('hidden', isLogin);
  document.getElementById('authTabLoginBtn').className = isLogin
    ? 'py-2 rounded-lg bg-white text-espresso-900 shadow-sm'
    : 'py-2 rounded-lg text-espresso-500 hover:text-espresso-900';
  document.getElementById('authTabRegisterBtn').className = !isLogin
    ? 'py-2 rounded-lg bg-white text-espresso-900 shadow-sm'
    : 'py-2 rounded-lg text-espresso-500 hover:text-espresso-900';
  document.getElementById('loginErrorMsg').classList.add('hidden');
  document.getElementById('regErrorMsg').classList.add('hidden');
}

function loginUser(user, action = 'LOGIN') {
  const emailLower = user.email.toLowerCase();
  const stamp = nowFormatted();
  let dbUser = state.users.find(u => u.email.toLowerCase() === emailLower);
  if (dbUser) {
    dbUser.lastLogin = stamp;
    dbUser.name = user.name || dbUser.name;
    dbUser.provider = user.provider || dbUser.provider;
  } else {
    dbUser = {
      id: user.id || ('u-' + Date.now()),
      name: user.name,
      email: user.email,
      password: user.password || '',
      phone: user.phone || '',
      role: user.role || 'customer',
      provider: user.provider || 'Email',
      bonusPoints: user.bonusPoints || 20,
      createdAt: stamp.split(' ')[0],
      lastLogin: stamp
    };
    state.users.unshift(dbUser);
  }

  if (!Array.isArray(dbUser.linkedProviders)) dbUser.linkedProviders = [dbUser.provider || 'Email'];
  if (user.provider && !dbUser.linkedProviders.includes(user.provider)) dbUser.linkedProviders.push(user.provider);
  state.currentUser = {
    id: dbUser.id, name: dbUser.name, email: dbUser.email,
    phone: dbUser.phone, address: dbUser.address || '', role: dbUser.role,
    provider: dbUser.provider, linkedProviders: [...dbUser.linkedProviders], bonusPoints: dbUser.bonusPoints || 0
  };
  saveAppState();
  saveSession();
  updateAuthUI();
  state.appliedCoupon = null;
  const cpInp = document.getElementById('couponInput'); if (cpInp) cpInp.value = '';
  updateWishlistBadge();
  updateNotifBadge();
  updateCartUI();
  renderCatalog();
  syncUserToGoogleSheet(dbUser, action);
  document.getElementById('authModal').classList.add('hidden');
  if (isAdmin()) showToast('Chào mừng Quản trị viên! Bạn đã mở quyền Quản trị & Users DB.');
  else showToast(`Đăng nhập thành công (${state.currentUser.provider}): ${state.currentUser.name}`);
  if (typeof state.pendingAfterLogin === 'function') {
    const fn = state.pendingAfterLogin;
    state.pendingAfterLogin = null;
    fn();
  }
}

function logoutUser() {
  state.currentUser = null;
  state.pendingAfterLogin = null;
  saveSession();
  updateAuthUI();
  state.appliedCoupon = null;
  const cpInp = document.getElementById('couponInput'); if (cpInp) cpInp.value = '';
  updateWishlistBadge();
  updateNotifBadge();
  updateCartUI();
  renderCatalog();
  ['accountModal', 'wishlistModal', 'notifModal', 'checkoutModal', 'cartDrawer', 'productModal', 'adminProductModal', 'adminBatchModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
  showToast('Đã đăng xuất');
}

// =========================================================================
// 4. SVG GENERATOR & VIEW SWITCHING
// =========================================================================
function renderProductSVG(product, accentHex = null, variantObj = null) {
  const imgSrc = (variantObj && variantObj.imageUrl) || product.imageUrl;
  if (imgSrc) {
    return `<img src="${imgSrc}" alt="${escapeHtml(product.name)}${variantObj ? ' - ' + escapeHtml(variantObj.label) : ''}" loading="lazy" class="w-full h-full object-cover rounded-xl transition-all duration-200" />`;
  }
  const color = accentHex || product.bottleColor || '#C59B49';
  const brandShort = product.brand.slice(0, 12).toUpperCase();
  if (product.shape === 'lipstick') {
    return `<svg viewBox="0 0 180 180" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="16" fill="#F6F0E6"/><ellipse cx="90" cy="154" rx="40" ry="8" fill="#2C1E16" opacity="0.08"/><rect x="74" y="88" width="32" height="62" rx="4" fill="#C59B49"/><rect x="77" y="54" width="26" height="35" rx="2" fill="#2C1E16"/><path d="M80 54 L80 34 C80 24 100 20 100 32 L100 54 Z" fill="${color}"/><text x="90" y="123" text-anchor="middle" font-size="7" fill="#FAF7F2" font-weight="bold">${brandShort}</text></svg>`;
  }
  if (product.shape === 'dropper') {
    return `<svg viewBox="0 0 180 180" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="16" fill="#F6F0E6"/><ellipse cx="90" cy="154" rx="44" ry="8" fill="#2C1E16" opacity="0.08"/><rect x="64" y="64" width="52" height="86" rx="10" fill="${color}"/><rect x="69" y="82" width="42" height="50" rx="4" fill="#FAF7F2" opacity="0.92"/><text x="90" y="103" text-anchor="middle" font-size="6.5" fill="#2C1E16" font-weight="bold">${brandShort}</text><text x="90" y="116" text-anchor="middle" font-size="5.5" fill="#8C6520">SERUM</text><rect x="79" y="50" width="22" height="15" rx="2" fill="#C59B49"/><rect x="84" y="28" width="12" height="23" rx="6" fill="#2C1E16"/></svg>`;
  }
  if (product.shape === 'jar') {
    return `<svg viewBox="0 0 180 180" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="16" fill="#F6F0E6"/><ellipse cx="90" cy="150" rx="52" ry="9" fill="#2C1E16" opacity="0.08"/><rect x="46" y="86" width="88" height="58" rx="12" fill="${color}" stroke="#D8C9B4"/><rect x="44" y="70" width="92" height="18" rx="6" fill="#C59B49"/><rect x="54" y="100" width="72" height="28" rx="4" fill="#FAF7F2" opacity="0.9"/><text x="90" y="117" text-anchor="middle" font-size="7" fill="#2C1E16" font-weight="bold">${brandShort}</text></svg>`;
  }
  if (product.shape === 'tube') {
    return `<svg viewBox="0 0 180 180" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="16" fill="#F6F0E6"/><ellipse cx="90" cy="156" rx="38" ry="7" fill="#2C1E16" opacity="0.08"/><path d="M62 34 L118 34 L110 130 L70 130 Z" fill="#FFFFFF" stroke="#D8C9B4"/><rect x="62" y="34" width="56" height="14" fill="${color}"/><rect x="75" y="130" width="30" height="20" rx="3" fill="#2C1E16"/><text x="90" y="82" text-anchor="middle" font-size="6.8" fill="#2C1E16" font-weight="bold">${brandShort}</text><text x="90" y="96" text-anchor="middle" font-size="6" fill="#8C6520">SPF 50+</text></svg>`;
  }
  return `<svg viewBox="0 0 180 180" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="16" fill="#F6F0E6"/><ellipse cx="90" cy="156" rx="44" ry="8" fill="#2C1E16" opacity="0.08"/><rect x="60" y="54" width="60" height="96" rx="12" fill="${color}" opacity="0.92"/><rect x="67" y="76" width="46" height="54" rx="4" fill="#FAF7F2" opacity="0.92"/><text x="90" y="100" text-anchor="middle" font-size="6.5" fill="#2C1E16" font-weight="bold">${brandShort}</text><text x="90" y="114" text-anchor="middle" font-size="5.5" fill="#6E5849">${product.category.toUpperCase()}</text><rect x="78" y="38" width="24" height="16" rx="3" fill="#C59B49"/><path d="M84 38 L84 26 L104 26" stroke="#2C1E16" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
}

function segmentBadgeClass(seg) {
  if (seg === 'Cao cấp') return 'bg-espresso-900 text-gold-300 border border-gold-500/40';
  if (seg === 'Trung cấp') return 'bg-gold-100 text-gold-700 border border-gold-300';
  return 'bg-cream-100 text-espresso-700 border border-cream-200';
}

function switchView(viewName) {
  if (viewName === 'admin' && !isAdmin()) {
    showToast('Chỉ tài khoản Admin mới có quyền truy cập trang Quản trị.', 'error');
    setAuthTab('login');
    document.getElementById('authModal').classList.remove('hidden');
    return;
  }
  state.view = viewName;
  document.getElementById('storefrontView').classList.toggle('hidden', viewName !== 'storefront');
  document.getElementById('routineView').classList.toggle('hidden', viewName !== 'routine');
  document.getElementById('adminView').classList.toggle('hidden', viewName !== 'admin');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (viewName === 'storefront') { renderFlashSaleSection(); renderCatalog(); }
  if (viewName === 'routine') renderRoutineView();
  if (viewName === 'admin') renderAdminView();
  if (window.lucide) window.lucide.createIcons();
}

// =========================================================================
// 5. FLASH SALE NEAR-EXPIRY, WISHLIST & COMPARE
// =========================================================================
function renderFlashSaleSection() {
  const activeList = state.flashSales.filter(f => f.active && daysUntilExpiry(f.endDate) >= 0);
  const sec = document.getElementById('flashSaleSection');
  if (!activeList.length) {
    sec.classList.add('hidden');
    return;
  }
  sec.classList.remove('hidden');
  document.getElementById('flashSaleGrid').innerHTML = activeList.map(fs => {
    const p = state.products.find(x => x.id === fs.productId);
    if (!p) return '';
    const v0 = p.variants[0];
    const eff = getEffectivePrice(p, v0);
    const days = daysUntilExpiry(fs.endDate);
    return `
      <div class="min-w-0 w-full overflow-hidden rounded-2xl bg-white/10 border border-gold-500/30 p-3 flex gap-3 items-start sm:items-center">
        <div class="w-16 h-16 rounded-xl bg-cream-50 p-1 shrink-0 overflow-hidden cursor-pointer fs-open-prod" data-fs-pid="${p.id}">${renderProductSVG(p, v0.color || p.bottleColor, v0)}</div>
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-gold-300 uppercase leading-tight">
            <span>${p.brand}</span>
            <span class="px-1.5 py-0.5 rounded bg-red-600 text-white">-${fs.discountPct}%</span>
            <span class="text-cream-200/80 font-medium">${fs.label} (${days > 0 ? `còn ${days} ngày` : fs.endDate})</span>
          </div>
          <div class="text-xs font-semibold text-white line-clamp-2 mt-1 leading-snug cursor-pointer fs-open-prod" data-fs-pid="${p.id}">${p.name}</div>
          <div class="flex flex-wrap items-center justify-between gap-2 mt-2">
            <div class="min-w-0">
              <span class="text-sm font-bold text-gold-300">${fmtPrice(eff.price)}</span>
              <span class="text-[10px] text-cream-200/60 line-through ml-1">${fmtPrice(v0.price)}</span>
            </div>
            <button data-fs-add="${p.id}" class="px-3 py-1 rounded-full gold-gradient text-white text-[11px] font-semibold shrink-0 hover:opacity-95">Mua ngay</button>
          </div>
        </div>
      </div>`;
  }).join('');
  document.querySelectorAll('.fs-open-prod').forEach(el => el.addEventListener('click', () => openProductModal(el.dataset.fsPid)));

  document.querySelectorAll('[data-fs-add]').forEach(btn => btn.addEventListener('click', () => {
    const p = state.products.find(x => x.id === btn.dataset.fsAdd);
    if (p) addToCart(p.id, p.variants[0].id, 1);
  }));
  if (window.lucide) window.lucide.createIcons();
}


function pushWishlistSaleNotification(product, reasonText, targetKey = null) {
  const keysToNotify = targetKey
    ? [targetKey]
    : Object.keys(state.wishlistsByUser).filter(k => Array.isArray(state.wishlistsByUser[k]) && state.wishlistsByUser[k].includes(product.id));

  if (!keysToNotify.length) return;
  keysToNotify.forEach(k => {
    const list = getUserNotifications(k);
    list.unshift({
      id: 'n-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      productId: product.id,
      title: `🔥 ${product.name} đang có đợt Sale!`,
      msg: reasonText,
      date: nowFormatted(),
      read: false
    });
  });
  saveAppState();
  updateNotifBadge();
  if (keysToNotify.includes(getActiveUserKey())) {
    showToast(`🔥 Sản phẩm yêu thích "${product.name}" vừa mở đợt Sale!`);
  } else {
    showToast(`Đã gửi thông báo Sale đến ${keysToNotify.length} tài khoản đã yêu thích sản phẩm này.`);
  }
}

function updateNotifBadge() {
  const unread = getUserNotifications().filter(n => !n.read).length;
  const b = document.getElementById('notifBadge');
  if (!b) return;
  b.textContent = unread;
  b.classList.toggle('hidden', unread === 0);
}

function renderNotifModal() {
  const box = document.getElementById('notifListContainer');
  const notifs = getUserNotifications();
  if (!notifs.length) {
    box.innerHTML = '<p class="text-sm text-espresso-500 text-center py-8">Chưa có thông báo khuyến mãi nào cho tài khoản này. Hãy bấm trái tim lưu sản phẩm yêu thích — hệ thống sẽ báo ngay khi có đợt Sale!</p>';
    return;
  }
  box.innerHTML = notifs.map(n => {
    const p = state.products.find(x => x.id === n.productId);
    const v0 = p ? p.variants[0] : null;
    const eff = p && v0 ? getEffectivePrice(p, v0) : null;
    return `
      <div class="p-3.5 rounded-2xl border ${n.read ? 'bg-white border-cream-200' : 'bg-gold-100/50 border-gold-300'} flex items-center gap-3">
        ${p ? `<div class="w-14 h-14 rounded-xl bg-cream-50 p-1 shrink-0">${renderProductSVG(p, v0.color || p.bottleColor, v0)}</div>` : ''}
        <div class="flex-1 min-w-0 text-xs">
          <div class="font-bold text-espresso-900">${escapeHtml(n.title)}</div>
          <div class="text-espresso-600 mt-0.5">${escapeHtml(n.msg)}</div>
          ${eff ? `<div class="mt-1"><strong class="text-red-700">${fmtPrice(eff.price)}</strong> <span class="text-espresso-400 line-through ml-1">${fmtPrice(v0.originalPrice)}</span></div>` : ''}
        </div>
        ${p ? `<button data-notif-buy="${p.id}" class="px-3 py-1.5 rounded-full gold-gradient text-white text-[11px] font-semibold shrink-0">Mua ngay</button>` : ''}
      </div>`;
  }).join('');

  box.querySelectorAll('[data-notif-buy]').forEach(btn => btn.addEventListener('click', () => {
    const p = state.products.find(x => x.id === btn.dataset.notifBuy);
    if (p) {
      addToCart(p.id, p.variants[0].id, 1);
      document.getElementById('notifModal').classList.add('hidden');
      document.getElementById('cartDrawer').classList.remove('hidden');
    }
  }));
  if (window.lucide) window.lucide.createIcons();
}

function toggleWishlist(pid) {
  if (!state.currentUser) {
    state.pendingAfterLogin = () => toggleWishlist(pid);
    setAuthTab('login');
    document.getElementById('authModal').classList.remove('hidden');
    showToast('Vui lòng đăng nhập để lưu sản phẩm yêu thích!', 'error');
    return;
  }
  const wl = getUserWishlist();
  const idx = wl.indexOf(pid);
  if (idx >= 0) {
    wl.splice(idx, 1);
    showToast('Đã bỏ khỏi danh sách yêu thích của tài khoản hiện tại.');
  } else {
    wl.push(pid);
    const prod = state.products.find(x => x.id === pid);
    if (prod) {
      const eff = getEffectivePrice(prod, prod.variants[0]);
      if (eff.isFlashSale) {
        pushWishlistSaleNotification(prod, `Sản phẩm bạn vừa yêu thích hiện đang mở Flash Sale -${eff.discountPct}% (còn ${fmtPrice(eff.price)}).`, getActiveUserKey());
      } else {
        showToast('Đã lưu vào mục yêu thích của bạn. Hệ thống sẽ báo ngay khi có đợt Sale.');
      }
    }
  }
  saveAppState();
  updateWishlistBadge();
  renderCatalog();
}

function updateWishlistBadge() {
  const wl = getUserWishlist();
  const b = document.getElementById('wishlistBadge');
  b.textContent = wl.length;
  b.classList.toggle('hidden', wl.length === 0);
}

function renderWishlistModal() {
  const box = document.getElementById('wishlistItemsContainer');
  const wl = getUserWishlist();
  if (!wl.length) {
    box.innerHTML = `<p class="text-sm text-espresso-500 text-center py-8">Tài khoản <strong>${state.currentUser ? state.currentUser.name : 'Khách'}</strong> chưa có sản phẩm yêu thích nào.</p>`;
    return;
  }
  box.innerHTML = wl.map(pid => {
    const p = state.products.find(x => x.id === pid);
    if (!p) return '';
    const v0 = p.variants[0];
    const eff = getEffectivePrice(p, v0);
    return `
      <div class="p-3 rounded-2xl bg-white border border-cream-200 flex items-center gap-3 overflow-hidden">
        <div class="w-16 h-16 rounded-xl bg-cream-50 p-1 shrink-0 overflow-hidden cursor-pointer wl-open-prod" data-wl-pid="${p.id}">${renderProductSVG(p, v0.color || p.bottleColor, v0)}</div>
        <div class="flex-1 min-w-0">
          <div class="text-xs font-bold text-espresso-900 line-clamp-2 cursor-pointer hover:text-gold-600 wl-open-prod" data-wl-pid="${p.id}">${p.name}</div>
          <div class="text-[11px] text-espresso-500 mt-0.5">${p.brand} · ~${p.estDays || 60} ngày</div>
          <div class="flex flex-wrap items-center gap-1.5 mt-1">
            <span class="text-sm font-bold ${eff.isFlashSale ? 'text-red-700' : 'text-gold-700'}">${fmtPrice(eff.price)}</span>
            ${eff.isFlashSale ? `<span class="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold whitespace-nowrap">🔥 Flash -${eff.discountPct}%</span>` : ''}
          </div>
        </div>
        <div class="flex flex-col gap-1.5 shrink-0">
          <button data-wl-add="${p.id}" class="px-3 py-1.5 rounded-full bg-espresso-900 text-cream-50 text-[11px] font-semibold hover:bg-gold-600 whitespace-nowrap">Thêm giỏ</button>
          <button data-wl-rem="${p.id}" class="text-[11px] text-rose-600 hover:underline text-center">Bỏ thích</button>
        </div>
      </div>`;
  }).join('');

  box.querySelectorAll('.wl-open-prod').forEach(el => el.addEventListener('click', () => {
    document.getElementById('wishlistModal').classList.add('hidden');
    openProductModal(el.dataset.wlPid);
  }));
  box.querySelectorAll('[data-wl-add]').forEach(b => b.addEventListener('click', () => {
    const p = state.products.find(x => x.id === b.dataset.wlAdd);
    if (!p) return;
    document.getElementById('wishlistModal').classList.add('hidden');
    addToCart(p.id, p.variants[0].id, 1);
  }));
  box.querySelectorAll('[data-wl-rem]').forEach(b => b.addEventListener('click', () => {
    toggleWishlist(b.dataset.wlRem);
    renderWishlistModal();
  }));
}

function toggleCompare(pid) {
  const idx = state.compareIds.indexOf(pid);
  if (idx >= 0) {
    state.compareIds.splice(idx, 1);
  } else {
    if (state.compareIds.length >= 3) {
      showToast('Chỉ so sánh tối đa 3 sản phẩm cùng lúc.', 'error');
      return;
    }
    state.compareIds.push(pid);
  }
  updateCompareBar();
  renderCatalog();
}

function updateCompareBar() {
  const bar = document.getElementById('compareBar');
  if (!state.compareIds.length) { bar.classList.add('hidden'); return; }
  bar.classList.remove('hidden');
  document.getElementById('compareBarText').textContent = `Đã chọn ${state.compareIds.length}/3 sản phẩm để so sánh`;
}

function renderCompareModal() {
  const items = state.compareIds.map(id => state.products.find(p => p.id === id)).filter(Boolean);
  if (items.length < 2) {
    showToast('Hãy chọn ít nhất 2 sản phẩm để so sánh.', 'error');
    return;
  }
  const rows = [
    { label: 'Sản phẩm', fn: p => `<div class="w-20 h-20 mx-auto mb-2">${renderProductSVG(p, p.variants[0].color || p.bottleColor)}</div><div class="font-bold text-espresso-900">${p.name}</div>` },
    { label: 'Thương hiệu / Phân khúc', fn: p => `${p.brand} <span class="px-2 py-0.5 rounded-full text-[10px] ${segmentBadgeClass(p.segment)}">${p.segment}</span>` },
    { label: 'Giá bán', fn: p => `<strong class="text-gold-700">${fmtPrice(getEffectivePrice(p, p.variants[0]).price)}</strong> (${p.variants[0].label})` },
    { label: 'Giá / 10ml', fn: p => p.variants[0].ml ? fmtPrice(Math.round((getEffectivePrice(p, p.variants[0]).price / p.variants[0].ml) * 10)) : 'Không áp dụng' },
    { label: 'Xuất xứ', fn: p => p.origin },
    { label: 'Loại da phù hợp', fn: p => p.skinTypes.join(', ') },
    { label: 'Hoạt chất chính', fn: p => p.actives.length ? p.actives.join(', ') : 'Dưỡng cơ bản' },
    { label: 'Đánh giá', fn: p => `★ ${p.rating}/5 (${p.reviewCount})` },
    { label: 'Thao tác', fn: p => `<button data-cmp-add="${p.id}" class="px-4 py-1.5 rounded-full gold-gradient text-white text-xs font-semibold">Thêm vào giỏ</button>` }
  ];

  document.getElementById('compareTableContainer').innerHTML = `
    <table class="w-full text-xs border-collapse">
      <tbody>
        ${rows.map(r => `
          <tr class="border-b border-cream-200">
            <th class="p-3 bg-cream-50 text-left font-semibold text-espresso-700 w-36">${r.label}</th>
            ${items.map(p => `<td class="p-3 text-center align-top">${r.fn(p)}</td>`).join('')}
          </tr>`).join('')}
      </tbody>
    </table>`;
  document.querySelectorAll('[data-cmp-add]').forEach(btn => btn.addEventListener('click', () => {
    const p = state.products.find(x => x.id === btn.dataset.cmpAdd);
    if (p) addToCart(p.id, p.variants[0].id, 1);
  }));
  document.getElementById('compareModal').classList.remove('hidden');
}

// =========================================================================
// 6. FILTERING & CATALOG RENDERING
// =========================================================================
function populateFilterOptions() {
  const brands = [...new Set(state.products.map(p => p.brand))].sort();
  document.getElementById('filterBrandSelect').innerHTML = `<option value="Tất cả">Tất cả thương hiệu</option>` +
    brands.map(b => `<option value="${b}">${b}</option>`).join('');

  const origins = ['Pháp', 'Mỹ', 'Hàn Quốc', 'Nhật Bản', 'Việt Nam'];
  document.getElementById('originCheckboxes').innerHTML = origins.map(o => `<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" value="${o}" class="origin-cb accent-gold-600" /> <span>${o}</span></label>`).join('');

  const skins = ['Da dầu', 'Da khô', 'Da hỗn hợp', 'Da nhạy cảm', 'Da mụn'];
  document.getElementById('skinTypeCheckboxes').innerHTML = skins.map(s => `<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" value="${s}" class="skin-cb accent-gold-600" /> <span>${s}</span></label>`).join('');

  const actives = ['Niacinamide', 'BHA/Salicylic Acid', 'Retinol', 'Vitamin C', 'Hyaluronic Acid', 'Peptides'];
  document.getElementById('activeCheckboxes').innerHTML = actives.map(a => `<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" value="${a}" class="active-cb accent-gold-600" /> <span>${a}</span></label>`).join('');

  document.querySelectorAll('.origin-cb').forEach(cb => cb.addEventListener('change', () => { state.filters.origins = [...document.querySelectorAll('.origin-cb:checked')].map(x => x.value); renderCatalog(); }));
  document.querySelectorAll('.skin-cb').forEach(cb => cb.addEventListener('change', () => { state.filters.skinTypes = [...document.querySelectorAll('.skin-cb:checked')].map(x => x.value); renderCatalog(); }));
  document.querySelectorAll('.active-cb').forEach(cb => cb.addEventListener('change', () => { state.filters.actives = [...document.querySelectorAll('.active-cb:checked')].map(x => x.value); renderCatalog(); }));
}

function getMinProductPrice(p) {
  return Math.min(...p.variants.map(v => getEffectivePrice(p, v).price));
}

function getFilteredProducts() {
  const f = state.filters;
  const q = normalizeVN(f.search.trim());
  let list = state.products.filter(p => {
    const minPrice = getMinProductPrice(p);
    if (f.category !== 'Tất cả' && p.category !== f.category) return false;
    if (f.segment !== 'Tất cả' && p.segment !== f.segment) return false;
    if (minPrice > f.maxPrice) return false;
    if (f.brand !== 'Tất cả' && p.brand !== f.brand) return false;
    if (f.origins.length && !f.origins.includes(p.origin)) return false;
    if (f.skinTypes.length && !f.skinTypes.some(st => p.skinTypes.includes(st))) return false;
    if (f.actives.length && !f.actives.some(ac => p.actives.includes(ac))) return false;
    if (q) {
      const hay = normalizeVN(`${p.name} ${p.brand} ${p.ingredients} ${p.actives.join(' ')} ${p.category} ${p.segment} ${p.origin}`);
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (f.sort === 'price-asc') list.sort((a, b) => getMinProductPrice(a) - getMinProductPrice(b));
  else if (f.sort === 'price-desc') list.sort((a, b) => getMinProductPrice(b) - getMinProductPrice(a));
  else if (f.sort === 'rating-desc') list.sort((a, b) => b.rating - a.rating);
  return list;
}

function renderActiveFilterChips() {
  const f = state.filters;
  const chips = [];
  if (f.search) chips.push({ label: `Tìm: "${f.search}"`, clear: () => { f.search = ''; document.getElementById('globalSearchInput').value = ''; document.getElementById('mobileSearchInput').value = ''; } });
  if (f.category !== 'Tất cả') chips.push({ label: `Danh mục: ${f.category}`, clear: () => { f.category = 'Tất cả'; syncFilterInputs(); } });
  if (f.segment !== 'Tất cả') chips.push({ label: `Phân khúc: ${f.segment}`, clear: () => { f.segment = 'Tất cả'; syncFilterInputs(); } });
  if (f.brand !== 'Tất cả') chips.push({ label: `Hãng: ${f.brand}`, clear: () => { f.brand = 'Tất cả'; syncFilterInputs(); } });
  if (f.maxPrice < 3500000) chips.push({ label: `Giá ≤ ${fmtPrice(f.maxPrice)}`, clear: () => { f.maxPrice = 3500000; syncFilterInputs(); } });
  f.origins.forEach(o => chips.push({ label: `Xuất xứ: ${o}`, clear: () => { f.origins = f.origins.filter(x => x !== o); syncFilterInputs(); } }));
  f.skinTypes.forEach(s => chips.push({ label: s, clear: () => { f.skinTypes = f.skinTypes.filter(x => x !== s); syncFilterInputs(); } }));
  f.actives.forEach(a => chips.push({ label: a, clear: () => { f.actives = f.actives.filter(x => x !== a); syncFilterInputs(); } }));

  const box = document.getElementById('activeFilterChips');
  if (!chips.length) { box.innerHTML = ''; return; }
  box.innerHTML = chips.map((c, idx) => `<button data-chip-idx="${idx}" class="chip-clear-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-100 text-gold-700 text-xs font-semibold hover:bg-gold-300/50"><span>${escapeHtml(c.label)}</span><i data-lucide="x" class="w-3 h-3"></i></button>`).join('');
  box.querySelectorAll('.chip-clear-btn').forEach(btn => btn.addEventListener('click', () => { chips[Number(btn.dataset.chipIdx)].clear(); renderCatalog(); }));
}

function syncFilterInputs() {
  const f = state.filters;
  document.querySelectorAll('input[name="filterCat"]').forEach(r => r.checked = (r.value === f.category));
  document.querySelectorAll('input[name="filterSegment"]').forEach(r => r.checked = (r.value === f.segment));
  document.getElementById('maxPriceSlider').value = f.maxPrice;
  document.getElementById('maxPriceLabel').textContent = fmtPrice(f.maxPrice);
  document.getElementById('filterBrandSelect').value = f.brand;
  document.querySelectorAll('.origin-cb').forEach(c => c.checked = f.origins.includes(c.value));
  document.querySelectorAll('.skin-cb').forEach(c => c.checked = f.skinTypes.includes(c.value));
  document.querySelectorAll('.active-cb').forEach(c => c.checked = f.actives.includes(c.value));
}

function resetAllFilters() {
  state.filters = { search: '', category: 'Tất cả', segment: 'Tất cả', maxPrice: 3500000, brand: 'Tất cả', origins: [], skinTypes: [], actives: [], sort: 'featured' };
  document.getElementById('globalSearchInput').value = '';
  document.getElementById('mobileSearchInput').value = '';
  document.getElementById('clearSearchBtn').classList.add('hidden');
  document.getElementById('sortSelect').value = 'featured';
  syncFilterInputs();
  renderCatalog();
}

function renderCatalog() {
  const list = getFilteredProducts();
  document.getElementById('catalogResultCount').textContent = `Đang hiển thị ${list.length} sản phẩm chính hãng`;
  renderActiveFilterChips();

  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('emptyCatalogState');
  if (!list.length) {
    grid.innerHTML = ''; empty.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = list.map(p => {
    const activeVarId = state.cardSelectedVariant[p.id];
    const v0 = p.variants.find(v => v.id === activeVarId) || p.variants[0];
    const eff = getEffectivePrice(p, v0);
    const discPct = Math.round((1 - eff.price / v0.originalPrice) * 100);
    const liked = getUserWishlist().includes(p.id);
    const compared = state.compareIds.includes(p.id);
    const variantPills = p.variants.map((v) => v.color
      ? `<button type="button" data-card-swatch-pid="${p.id}" data-card-swatch-vid="${v.id}" title="${v.label}" class="card-swatch-btn w-4 h-4 rounded-full border border-espresso-400/40 inline-block transition-transform hover:scale-110 ${v.id === v0.id ? 'ring-2 ring-gold-600 ring-offset-1 scale-110' : ''}" style="background:${v.color}"></button>`
      : `<span class="px-2 py-0.5 rounded-md bg-cream-100 text-[10px] font-medium text-espresso-700">${v.label}</span>`
    ).join('');

    return `
      <article class="group bg-white rounded-2xl border border-cream-200 overflow-hidden hover:shadow-lg hover:border-gold-300 transition-all flex flex-col">
        <div class="relative p-2.5 sm:p-4 pb-1.5 sm:pb-2">
          <div class="flex items-center justify-between gap-1 mb-2">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap ${segmentBadgeClass(p.segment)}">${p.segment}</span>
            <div class="flex items-center gap-0.5 shrink-0">
              <button data-wl-toggle="${p.id}" class="p-1 rounded-full hover:bg-cream-100" title="Yêu thích">
                <i data-lucide="heart" class="w-3.5 h-3.5 ${liked ? 'text-rose-600 fill-rose-600' : 'text-espresso-400'}"></i>
              </button>
              <button data-cmp-toggle="${p.id}" class="p-1 rounded-full ${compared ? 'bg-gold-100 text-gold-700' : 'hover:bg-cream-100 text-espresso-400'}" title="So sánh sản phẩm">
                <i data-lucide="scale" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
          <div class="relative aspect-square rounded-xl overflow-hidden bg-cream-50 group-hover:scale-[1.02] transition-transform cursor-pointer product-open-trigger" data-pid="${p.id}">
            ${eff.isFlashSale ? `<span class="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold shadow-sm">Flash -${eff.discountPct}%</span>` : (discPct > 0 ? `<span class="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-white/95 text-red-700 text-[10px] font-bold shadow-sm border border-red-100">-${discPct}%</span>` : '')}
            ${renderProductSVG(p, v0.color || p.bottleColor, v0)}
          </div>
        </div>
        <div class="p-2.5 sm:p-4 pt-1.5 sm:pt-2 flex-1 flex flex-col justify-between space-y-2">
          <div>
            <div class="flex items-center justify-between text-[11px] text-espresso-500 font-medium">
              <span class="uppercase tracking-wider text-gold-700 font-semibold">${p.brand}</span>
              <span class="inline-flex items-center gap-0.5 text-espresso-700">
                <i data-lucide="star" class="w-3 h-3 fill-gold-500 text-gold-500"></i> ${p.rating} (${p.reviewCount})
              </span>
            </div>
            <h3 class="font-semibold text-xs sm:text-sm text-espresso-900 mt-1 line-clamp-2 cursor-pointer hover:text-gold-600 product-open-trigger" data-pid="${p.id}">${escapeHtml(p.name)}</h3>
            <div class="flex flex-wrap items-center gap-1.5 mt-2">${variantPills}</div>
          </div>
          <div class="pt-2 border-t border-cream-100 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div class="flex items-baseline gap-1.5 sm:block min-w-0">
              <div class="font-bold text-sm sm:text-base ${eff.isFlashSale ? 'text-red-700' : 'text-espresso-900'}">${fmtPrice(eff.price)}</div>
              <div class="text-[11px] text-espresso-400 line-through">${fmtPrice(v0.originalPrice)}</div>
            </div>
            <button data-quick-add="${p.id}" class="w-full sm:w-auto px-3 py-2 rounded-full bg-espresso-900 text-cream-50 text-xs font-semibold hover:bg-gold-600 transition-colors inline-flex items-center justify-center gap-1 shrink-0 whitespace-nowrap">
              <i data-lucide="plus" class="w-3.5 h-3.5 shrink-0"></i><span>Thêm</span>
            </button>
          </div>
        </div>
      </article>`;
  }).join('');

  grid.querySelectorAll('.product-open-trigger').forEach(el => el.addEventListener('click', () => openProductModal(el.dataset.pid)));
  grid.querySelectorAll('[data-wl-toggle]').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); toggleWishlist(btn.dataset.wlToggle); }));
  grid.querySelectorAll('[data-cmp-toggle]').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); toggleCompare(btn.dataset.cmpToggle); }));
  grid.querySelectorAll('.card-swatch-btn').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    state.cardSelectedVariant[btn.dataset.cardSwatchPid] = btn.dataset.cardSwatchVid;
    renderCatalog();
  }));
  grid.querySelectorAll('[data-quick-add]').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const p = state.products.find(x => x.id === btn.dataset.quickAdd);
    const activeVid = state.cardSelectedVariant[p.id];
    const chosen = p.variants.find(v => v.id === activeVid && v.stock > 0) || p.variants.find(v => v.stock > 0);
    if (!chosen) { showToast('Sản phẩm tạm hết hàng!', 'error'); return; }
    addToCart(p.id, chosen.id, 1);
  }));
  if (window.lucide) window.lucide.createIcons();
}

// =========================================================================
// 7. PRODUCT DETAIL MODAL (WITH SKIN-TYPE REVIEW FILTER & SUBMIT REVIEW)
// =========================================================================
function openProductModal(productId) {
  const p = state.products.find(x => x.id === productId);
  if (!p) return;
  trackRecentlyViewed(productId);
  let selectedVar = p.variants.find(v => v.stock > 0) || p.variants[0];

  let previewTone = { label: 'Da trung bình', hex: '#DFB995' };
  let selectedReviewStars = 5;
  let pendingReviewMedia = []; // { type: 'image'|'video', url: string }
  let pendingReviewText = '';

  const modal = document.getElementById('productModal');
  const content = document.getElementById('productModalContent');

  function renderDetail() {
    const eff = getEffectivePrice(p, selectedVar);
    const variantsHtml = p.variants.map(v => {
      const isSelected = v.id === selectedVar.id;
      const out = v.stock <= 0;
      const baseCls = `detail-var-btn px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${isSelected ? 'border-gold-600 bg-gold-100/60 text-espresso-900 font-semibold' : 'border-cream-200 bg-white text-espresso-700'} ${out ? 'opacity-40 cursor-not-allowed line-through' : 'hover:border-gold-500'}`;
      return v.color
        ? `<button data-var-id="${v.id}" ${out ? 'disabled' : ''} class="${baseCls} flex items-center gap-2"><span class="w-4 h-4 rounded-full border border-espresso-400/40" style="background:${v.color}"></span><span>${v.label} ${out ? '(Hết)' : ''}</span></button>`
        : `<button data-var-id="${v.id}" ${out ? 'disabled' : ''} class="${baseCls}">${v.label} ${out ? '(Hết)' : ''}</button>`;
    }).join('');



    content.innerHTML = `
      <div class="grid md:grid-cols-12 gap-7">
        <div class="md:col-span-5 space-y-3">
          <div class="aspect-square rounded-2xl bg-white border border-cream-200 p-4 shadow-sm">
            ${renderProductSVG(p, selectedVar.color || p.bottleColor, selectedVar)}
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div class="aspect-square rounded-xl bg-white border-2 border-gold-500 p-1.5">${renderProductSVG(p, selectedVar.color || p.bottleColor, selectedVar)}</div>
            <div class="aspect-square rounded-xl bg-cream-100 border border-cream-200 p-2 flex flex-col items-center justify-center text-center text-[10px] text-espresso-700">
              <span class="font-bold text-gold-700">${p.origin}</span><span>Xuất xứ</span>
            </div>
            <div class="aspect-square rounded-xl bg-cream-100 border border-cream-200 p-2 flex flex-col items-center justify-center text-center text-[10px] text-espresso-700">
              <span class="font-bold text-espresso-900">~${p.estDays || 60} ngày</span><span>Dùng dự kiến</span>
            </div>
          </div>
        </div>

        <div class="md:col-span-7 space-y-4">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-3 py-0.5 rounded-full text-xs font-semibold ${segmentBadgeClass(p.segment)}">${p.segment}</span>
            <span class="text-xs font-bold uppercase tracking-wider text-gold-700">${p.brand}</span>
            ${eff.isFlashSale ? `<span class="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-bold">Flash Sale Cận Date (${eff.exp})</span>` : ''}
          </div>
          <h2 class="font-serif-display text-2xl font-bold text-espresso-900 leading-snug">${escapeHtml(p.name)}</h2>
          <div class="flex items-center gap-3 text-xs text-espresso-600">
            <span class="inline-flex items-center gap-1 font-semibold text-espresso-900"><i data-lucide="star" class="w-4 h-4 fill-gold-500 text-gold-500"></i> ${p.rating}/5</span>
            <span>(${p.reviewCount} đánh giá)</span>
            <span class="px-2 py-0.5 rounded-full ${selectedVar.stock > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'} font-semibold">
              ${selectedVar.stock > 0 ? `Còn ${selectedVar.stock} sản phẩm` : 'Tạm hết hàng'}
            </span>
          </div>

          <div class="flex items-baseline gap-3 py-2 border-y border-cream-200">
            <span class="font-serif-display text-2xl font-bold ${eff.isFlashSale ? 'text-red-700' : 'text-gold-700'}">${fmtPrice(eff.price)}</span>
            <span class="text-sm text-espresso-400 line-through">${fmtPrice(selectedVar.originalPrice)}</span>
          </div>

          <div>
            <div class="text-xs font-semibold text-espresso-700 mb-2">Chọn màu sắc / dung tích:</div>
            <div class="flex flex-wrap gap-2">${variantsHtml}</div>
          </div>
          ${selectedVar.color ? `
            <div class="p-3.5 rounded-2xl bg-white border border-gold-300/70 space-y-2.5 text-xs">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span class="font-bold text-espresso-900">✨ Thử màu lên tông da (Shade Preview)</span>
                <div class="flex flex-wrap items-center gap-1.5">
                  ${[
                    { label: 'Da sáng', hex: '#F5DEC9' },
                    { label: 'Da trung bình', hex: '#DFB995' },
                    { label: 'Da ngăm', hex: '#B5835A' }
                  ].map(t => `<button type="button" data-tone-label="${t.label}" data-tone-hex="${t.hex}" class="tone-btn flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] ${previewTone.label === t.label ? 'border-gold-600 bg-gold-100 font-semibold' : 'border-cream-200'}"><span class="w-3 h-3 rounded-full border border-black/10" style="background:${t.hex}"></span>${t.label}</button>`).join('')}
                </div>
              </div>
              <div class="h-14 rounded-xl flex items-center justify-center relative overflow-hidden border border-cream-200" style="background:${previewTone.hex}">
                <div class="w-28 h-7 rounded-full shadow-md border border-white/30" style="background:${selectedVar.color}; opacity:0.92;"></div>
                <span class="absolute bottom-1 right-2 text-[10px] px-2 py-0.5 rounded-full bg-white/85 text-espresso-900 font-medium">${selectedVar.label} trên ${previewTone.label}</span>
              </div>
            </div>` : ''}

          <div class="flex items-center gap-3 pt-1">
            <div class="flex items-center border border-cream-200 rounded-full bg-white">
              <button id="detailQtyMinus" class="px-3 py-2 text-espresso-700 hover:text-espresso-900">-</button>
              <input id="detailQtyInput" type="number" min="1" max="${Math.max(1, selectedVar.stock)}" value="1" class="w-10 text-center text-sm font-semibold bg-transparent focus:outline-none" />
              <button id="detailQtyPlus" class="px-3 py-2 text-espresso-700 hover:text-espresso-900">+</button>
            </div>
            <button id="detailAddCartBtn" ${selectedVar.stock <= 0 ? 'disabled' : ''} class="flex-1 py-3 rounded-full gold-gradient text-white text-sm font-semibold shadow-sm hover:opacity-95 disabled:opacity-40">
              Thêm vào giỏ hàng
            </button>
          </div>

          <div class="space-y-3 pt-2 text-xs leading-relaxed">
            <div class="p-3.5 rounded-2xl bg-white border border-cream-200">
              <div class="font-bold text-espresso-900 mb-1">Công dụng &amp; Loại da khuyên dùng</div>
              <p class="text-espresso-700">${escapeHtml(p.benefits)}</p>
              <div class="flex flex-wrap gap-1.5 mt-2">
                ${p.skinTypes.map(s => `<span class="px-2 py-0.5 rounded-full bg-cream-100 text-espresso-700 font-medium">${s}</span>`).join('')}
                ${p.actives.map(a => `<span class="px-2 py-0.5 rounded-full bg-gold-100 text-gold-700 font-semibold">${a}</span>`).join('')}
              </div>
            </div>
            <div class="p-3.5 rounded-2xl bg-white border border-cream-200">
              <div class="font-bold text-espresso-900 mb-1">Bảng thành phần chi tiết (INCI)</div>
              <p class="text-espresso-500">${escapeHtml(p.ingredients)}</p>
            </div>
            <div class="p-3.5 rounded-2xl bg-white border border-cream-200 space-y-3">
              <div class="font-bold text-espresso-900">Đánh giá từ khách đã mua</div>
              <div class="space-y-3 max-h-56 overflow-y-auto scrollbar-thin">
                ${p.reviews.length ? p.reviews.map(r => `
                  <div class="border-b border-cream-100 last:border-0 pb-2.5 last:pb-0 space-y-1.5">
                    <div class="flex justify-between items-center text-[11px]">
                      <strong class="text-espresso-900">${escapeHtml(r.user)} <span class="text-emerald-700 font-normal">· Đã mua hàng</span></strong>
                      <span class="text-gold-600 font-semibold">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} <span class="text-espresso-400 font-normal">· ${r.date}</span></span>
                    </div>
                    <p class="text-espresso-700">${escapeHtml(r.comment)}</p>
                    ${Array.isArray(r.media) && r.media.length ? `
                      <div class="flex flex-wrap gap-2 pt-1">
                        ${r.media.map(m => m.type === 'video'
                          ? `<video src="${m.url}" controls playsinline class="w-32 h-24 rounded-xl object-cover border border-cream-200 bg-black"></video>`
                          : `<img src="${m.url}" alt="Ảnh đánh giá của khách" loading="lazy" class="w-20 h-20 rounded-xl object-cover border border-cream-200" />`
                        ).join('')}
                      </div>` : ''}
                  </div>`).join('') : '<p class="text-espresso-400 italic">Chưa có đánh giá nào.</p>'}
              </div>
              ${!state.currentUser ? `
                <div class="pt-3 border-t border-cream-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-espresso-600">
                  <span>Hãy đăng nhập để đánh giá.</span>
                  <button type="button" id="revLoginPromptBtn" class="px-3 py-1 rounded-full bg-espresso-900 text-cream-50 font-semibold">Đăng nhập ngay</button>
                </div>
              ` : !hasPurchasedProduct(p.id) ? `
                <div class="pt-3 border-t border-cream-100 p-2.5 rounded-xl bg-cream-50 border border-cream-200 text-[11px] text-espresso-600">
                  Chỉ khách hàng <strong>đã từng mua sản phẩm này</strong> mới có thể gửi đánh giá (1–5 sao, ảnh/video).
                </div>
              ` : `
              <form id="newReviewForm" class="pt-3 border-t border-cream-100 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-1">
                    <span class="text-[11px] font-semibold text-espresso-700 mr-1">Chọn sao:</span>
                    ${[1, 2, 3, 4, 5].map(st => `<button type="button" data-star-val="${st}" class="rev-star-btn text-lg leading-none transition-transform hover:scale-110 ${st <= selectedReviewStars ? 'text-gold-500' : 'text-cream-300'}">★</button>`).join('')}
                    <span class="text-[11px] font-bold text-gold-700 ml-1">${selectedReviewStars}/5 sao</span>
                  </div>
                  <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cream-100 hover:bg-gold-100 text-[11px] font-semibold text-espresso-800 cursor-pointer">
                    <i data-lucide="camera" class="w-3.5 h-3.5 text-gold-700"></i>
                    <span>Thêm ảnh / video</span>
                    <input id="nrMediaInput" type="file" accept="image/*,video/*" multiple class="hidden" />
                  </label>
                </div>
                ${pendingReviewMedia.length ? `
                  <div class="flex flex-wrap gap-2">
                    ${pendingReviewMedia.map((m, idx) => `
                      <div class="relative">
                        ${m.type === 'video'
                          ? `<video src="${m.url}" class="w-16 h-16 rounded-lg object-cover border border-gold-300 bg-black"></video>`
                          : `<img src="${m.url}" alt="Ảnh xem trước" loading="lazy" class="w-16 h-16 rounded-lg object-cover border border-gold-300" />`}
                        <button type="button" data-rm-rev-media="${idx}" class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center">×</button>
                      </div>`).join('')}
                  </div>` : ''}
                <div class="flex gap-2">
                  <input id="nrText" type="text" required value="${escapeHtml(pendingReviewText)}" placeholder="Viết cảm nhận của bạn về sản phẩm..." class="flex-1 px-3 py-2 rounded-xl border border-cream-200 bg-cream-50 text-xs focus:outline-none focus:border-gold-500" />
                  <button type="submit" class="px-4 py-2 rounded-xl bg-espresso-900 text-cream-50 text-xs font-semibold shrink-0 hover:bg-gold-600 transition-colors">Gửi</button>
                </div>
              </form>`}
            </div>
          </div>
        </div>
      </div>`;

    content.querySelectorAll('.detail-var-btn').forEach(btn => btn.addEventListener('click', () => { selectedVar = p.variants.find(v => v.id === btn.dataset.varId); renderDetail(); }));
    content.querySelectorAll('.tone-btn').forEach(btn => btn.addEventListener('click', () => { previewTone = { label: btn.dataset.toneLabel, hex: btn.dataset.toneHex }; renderDetail(); }));

    const qtyInput = document.getElementById('detailQtyInput');
    document.getElementById('detailQtyMinus').addEventListener('click', () => { qtyInput.value = Math.max(1, Number(qtyInput.value) - 1); });
    document.getElementById('detailQtyPlus').addEventListener('click', () => { qtyInput.value = Math.min(selectedVar.stock, Number(qtyInput.value) + 1); });
    document.getElementById('detailAddCartBtn').addEventListener('click', () => {
      const qty = Math.max(1, Math.min(selectedVar.stock, Number(qtyInput.value) || 1));
      addToCart(p.id, selectedVar.id, qty);
      modal.classList.add('hidden');
    });
    const saveDraftText = () => { const el = document.getElementById('nrText'); if (el) pendingReviewText = el.value; };
    content.querySelectorAll('.rev-star-btn').forEach(btn => btn.addEventListener('click', () => {
      saveDraftText();
      selectedReviewStars = Number(btn.dataset.starVal);
      renderDetail();
    }));
    content.querySelectorAll('[data-rm-rev-media]').forEach(btn => btn.addEventListener('click', () => {
      saveDraftText();
      pendingReviewMedia.splice(Number(btn.dataset.rmRevMedia), 1);
      renderDetail();
    }));
    const mediaInp = document.getElementById('nrMediaInput');
    if (mediaInp) {
      mediaInp.addEventListener('change', (ev) => {
        saveDraftText();
        const files = [...(ev.target.files || [])].slice(0, 4);
        files.forEach(file => {
          if (file.type.startsWith('video/')) {
            if (file.size > 3 * 1024 * 1024) {
              showToast('Video quá lớn (> 3MB). Vui lòng chọn clip ngắn dưới 3MB để lưu bền vững.', 'error');
              return;
            }
            const vReader = new FileReader();
            vReader.onload = () => {
              pendingReviewMedia.push({ type: 'video', url: vReader.result });
              renderDetail();
            };
            vReader.readAsDataURL(file);
          } else if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = () => {
              pendingReviewMedia.push({ type: 'image', url: reader.result });
              renderDetail();
            };
            reader.readAsDataURL(file);
          }
        });
      });
    }
    const revLoginBtn = document.getElementById('revLoginPromptBtn');
    if (revLoginBtn) {
      revLoginBtn.addEventListener('click', () => {
        setAuthTab('login');
        document.getElementById('authModal').classList.remove('hidden');
      });
    }
    const nrForm = document.getElementById('newReviewForm');
    if (nrForm) nrForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const comment = document.getElementById('nrText').value.trim();
      if (!comment) return;
      p.reviews.unshift({
        user: state.currentUser ? state.currentUser.name : 'Khách mua hàng',
        date: nowFormatted().split(' ')[0],
        rating: selectedReviewStars,
        comment,
        media: [...pendingReviewMedia]
      });
      const prevCount = Number(p.reviewCount || 0);
      const prevRating = Number(p.rating || 5);
      p.rating = Number((((prevRating * prevCount) + selectedReviewStars) / (prevCount + 1)).toFixed(1));
      p.reviewCount = prevCount + 1;
      selectedReviewStars = 5;
      pendingReviewMedia = [];
      pendingReviewText = '';
      saveAppState();
      showToast('Cảm ơn bạn đã gửi đánh giá!');
      renderDetail();
      renderCatalog();
    });
    if (window.lucide) window.lucide.createIcons();
  }

  renderDetail();
  modal.classList.remove('hidden');
}

// =========================================================================
// 8. ROUTINE BUILDER
// =========================================================================
function renderRoutineView() {
  const skins = ['Da dầu', 'Da khô', 'Da hỗn hợp', 'Da nhạy cảm', 'Da mụn'];
  const concerns = [
    { id: 'mụn', label: 'Giảm mụn' }, { id: 'thâm sạm', label: 'Mờ thâm sạm' },
    { id: 'cấp ẩm', label: 'Cấp ẩm sâu' }, { id: 'chống lão hóa', label: 'Chống lão hóa' }
  ];
  const budgets = [
    { id: 'Bình dân', label: 'Bình dân', desc: 'Dưới 300k/sản phẩm' },
    { id: 'Trung cấp', label: 'Trung cấp', desc: '300k – 1 triệu/sản phẩm' },
    { id: 'Cao cấp', label: 'Cao cấp', desc: 'Trên 1 triệu/sản phẩm' }
  ];

  document.getElementById('routineSkinGroup').innerHTML = skins.map(s => `<button data-rskin="${s}" class="rskin-btn px-3 py-2 rounded-xl border text-xs font-medium text-left transition-all ${state.routine.skinType === s ? 'border-gold-600 bg-gold-100 text-espresso-900 font-semibold' : 'border-cream-200 text-espresso-700 hover:border-gold-300'}">${s}</button>`).join('');
  document.getElementById('routineConcernGroup').innerHTML = concerns.map(c => `<button data-rconcern="${c.id}" class="rconcern-btn px-3 py-2 rounded-xl border text-xs font-medium text-left transition-all ${state.routine.concern === c.id ? 'border-gold-600 bg-gold-100 text-espresso-900 font-semibold' : 'border-cream-200 text-espresso-700 hover:border-gold-300'}">${c.label}</button>`).join('');
  document.getElementById('routineBudgetGroup').innerHTML = budgets.map(b => `<button data-rbudget="${b.id}" class="rbudget-btn w-full p-3 rounded-xl border text-left transition-all ${state.routine.budget === b.id ? 'border-gold-600 bg-gold-100 text-espresso-900' : 'border-cream-200 text-espresso-700 hover:border-gold-300'}"><div class="text-xs font-semibold">${b.label}</div><div class="text-[11px] text-espresso-500">${b.desc}</div></button>`).join('');

  document.querySelectorAll('.rskin-btn').forEach(b => b.addEventListener('click', () => { state.routine.skinType = b.dataset.rskin; renderRoutineView(); }));
  document.querySelectorAll('.rconcern-btn').forEach(b => b.addEventListener('click', () => { state.routine.concern = b.dataset.rconcern; renderRoutineView(); }));
  document.querySelectorAll('.rbudget-btn').forEach(b => b.addEventListener('click', () => { state.routine.budget = b.dataset.rbudget; renderRoutineView(); }));

  computeAndRenderRoutine();
}

function computeAndRenderRoutine() {
  const steps = ['Làm sạch', 'Tinh chất/Serum', 'Dưỡng ẩm', 'Chống nắng'];
  const { skinType, concern, budget } = state.routine;

  const selected = steps.map(step => {
    const pool = state.products.filter(p => p.routineStep === step && p.segment === budget && p.variants.some(v => v.stock > 0));
    pool.sort((a, b) => {
      const scoreA = (a.skinTypes.includes(skinType) ? 2 : 0) + (a.concerns.includes(concern) ? 2 : 0) + a.rating * 0.1;
      const scoreB = (b.skinTypes.includes(skinType) ? 2 : 0) + (b.concerns.includes(concern) ? 2 : 0) + b.rating * 0.1;
      return scoreB - scoreA;
    });
    const prod = pool[0] || state.products.find(p => p.routineStep === step && p.variants.some(v => v.stock > 0));
    const variant = prod ? prod.variants.find(v => v.stock > 0) : null;
    return { step, prod, variant };
  }).filter(item => item.prod && item.variant);

  state.routine.recommended = selected;
  const total = selected.reduce((s, i) => s + getEffectivePrice(i.prod, i.variant).price, 0);

  document.getElementById('routineRationale').textContent = `Phù hợp cho ${skinType}, tập trung cải thiện "${concern}" trong phân khúc ${budget}.`;
  document.getElementById('routineTotalPrice').textContent = fmtPrice(total);

  document.getElementById('routineStepsGrid').innerHTML = selected.map((item, idx) => `
    <div class="p-4 rounded-2xl bg-cream-50 border border-cream-200 flex gap-3.5 items-center">
      <div class="w-20 h-20 rounded-xl bg-white border border-cream-200 shrink-0 p-1">${renderProductSVG(item.prod, item.variant.color || item.prod.bottleColor)}</div>
      <div class="min-w-0 flex-1">
        <div class="text-[10px] font-bold uppercase tracking-wider text-gold-700">Bước ${idx + 1}: ${item.step}</div>
        <div class="text-xs font-semibold text-espresso-900 line-clamp-2 mt-0.5">${item.prod.name}</div>
        <div class="text-[11px] text-espresso-500 mt-0.5">${item.prod.brand} · ${item.variant.label}</div>
        <div class="text-sm font-bold text-espresso-900 mt-1">${fmtPrice(getEffectivePrice(item.prod, item.variant).price)}</div>
      </div>
    </div>`).join('');

  const schedBox = document.getElementById('routineScheduleBox');
  if (schedBox && selected.length) {
    const clean = selected.find(x => x.step === 'Làm sạch')?.prod?.name || 'Sữa rửa mặt';
    const serumObj = selected.find(x => x.step === 'Tinh chất/Serum')?.prod;
    const moist = selected.find(x => x.step === 'Dưỡng ẩm')?.prod?.name || 'Kem dưỡng ẩm';
    const sun = selected.find(x => x.step === 'Chống nắng')?.prod?.name || 'Kem chống nắng';
    const hasStrongActive = serumObj && (serumObj.actives.includes('Retinol') || serumObj.actives.includes('BHA/Salicylic Acid'));
    schedBox.innerHTML = `
      <div class="flex items-center justify-between">
        <div class="font-bold text-espresso-900">📅 Lịch bôi Skincare Sáng – Tối (AM/PM)</div>
        <span class="px-2 py-0.5 rounded-full bg-gold-100 text-gold-700 text-[10px] font-semibold">Tự động tối ưu tránh kích ứng</span>
      </div>
      <div class="grid sm:grid-cols-2 gap-3 pt-1">
        <div class="p-3 rounded-xl bg-white border border-cream-200 space-y-1">
          <div class="font-bold text-amber-700">☀️ Buổi Sáng (AM · Hàng ngày)</div>
          <div>1. ${clean}</div>
          <div>2. ${hasStrongActive ? 'Bỏ qua Treatment mạnh (dùng buổi tối)' : (serumObj ? serumObj.name : 'Tinh chất')}</div>
          <div>3. ${moist}</div>
          <div>4. <strong>${sun}</strong> (thoa lại sau 3–4 giờ)</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-cream-200 space-y-1">
          <div class="font-bold text-indigo-900">🌙 Buổi Tối (PM · ${hasStrongActive ? 'Treatment T2-T4-T6' : 'Hàng ngày'})</div>
          <div>1. ${clean}</div>
          <div>2. <strong>${serumObj ? serumObj.name : 'Tinh chất'}</strong>${hasStrongActive ? ' <span class="text-red-700">(Cách ngày T2-T4-T6)</span>' : ''}</div>
          <div>3. ${moist} (khóa ẩm phục hồi)</div>
        </div>
      </div>`;
  }
  if (window.lucide) window.lucide.createIcons();
}

// =========================================================================
// 9. CART, INGREDIENT CONFLICT CHECKER, COUPONS, LOYALTY & VIETQR
// =========================================================================
function detectCartIngredientConflicts() {
  const actives = new Set();
  getUserCart().forEach(item => {
    const p = state.products.find(x => x.id === item.productId);
    if (p) p.actives.forEach(a => actives.add(a));
  });
  const warnings = [];
  if (actives.has('Retinol') && actives.has('BHA/Salicylic Acid')) {
    warnings.push('<strong>Retinol + BHA/Salicylic Acid:</strong> Không nên dùng chồng cùng một buổi để tránh khô bong, kích ứng. Hãy dùng BHA cách ngày hoặc buổi sáng (kèm chống nắng), Retinol buổi tối.');
  }
  if (actives.has('Retinol') && actives.has('Vitamin C')) {
    warnings.push('<strong>Retinol + Vitamin C:</strong> Nên tách Routine — dùng Vitamin C buổi sáng giúp tăng bảo vệ UV và Retinol buổi tối để phục hồi da.');
  }
  if (actives.has('Vitamin C') && actives.has('BHA/Salicylic Acid')) {
    warnings.push('<strong>Vitamin C + BHA:</strong> Cả hai đều có tính acid nhẹ, da nhạy cảm nên dùng cách buổi để giảm cảm giác châm chích.');
  }
  return warnings;
}


function requireLoginToBuy(pendingAction) {
  if (state.currentUser) return true;
  state.pendingAfterLogin = pendingAction || null;
  setAuthTab('login');
  document.getElementById('authModal').classList.remove('hidden');
  showToast('Vui lòng đăng nhập hoặc đăng ký tài khoản để mua hàng!', 'error');
  return false;
}

function addToCart(productId, variantId, qty = 1) {
  if (!requireLoginToBuy(() => addToCart(productId, variantId, qty))) return;
  const p = state.products.find(x => x.id === productId);
  const v = p?.variants.find(x => x.id === variantId);
  if (!p || !v || v.stock <= 0) { showToast('Biến thể này hiện đã hết hàng.', 'error'); return; }
  const existing = getUserCart().find(c => c.productId === productId && c.variantId === variantId);
  const currentQty = existing ? existing.qty : 0;
  if (currentQty + qty > v.stock) { showToast(`Chỉ còn tối đa ${v.stock} sản phẩm trong kho.`, 'error'); return; }
  if (existing) existing.qty += qty;
  else getUserCart().push({ productId, variantId, qty });
  saveAppState();
  updateCartUI();
  showToast(`Đã thêm "${p.name}" vào giỏ hàng.`);
}

function calculateCartTotals() {
  let subtotal = 0;
  let highendSubtotal = 0;
  getUserCart().forEach(item => {
    const p = state.products.find(x => x.id === item.productId);
    const v = p?.variants.find(x => x.id === item.variantId);
    if (p && v) {
      const unitPrice = getEffectivePrice(p, v).price;
      const line = unitPrice * item.qty;
      subtotal += line;
      if (p.segment === 'Cao cấp') highendSubtotal += line;
    }
  });

  let discount = 0;
  let couponNote = '';
  if (state.appliedCoupon) {
    const v = state.vouchers.find(x => x.code.toUpperCase() === state.appliedCoupon && x.active);
    if (!v) {
      couponNote = `Mã ${state.appliedCoupon} hiện không hoạt động.`;
    } else {
      let eligibleTotal = subtotal;
      if (v.segment !== 'Tất cả') {
        eligibleTotal = 0;
        getUserCart().forEach(item => {
          const prod = state.products.find(x => x.id === item.productId);
          const vari = prod?.variants.find(x => x.id === item.variantId);
          if (prod && vari && prod.segment === v.segment) eligibleTotal += getEffectivePrice(prod, vari).price * item.qty;
        });
      }
      if (eligibleTotal >= v.minOrder) {
        discount = v.type === 'percent' ? Math.round(eligibleTotal * (v.value / 100)) : Math.min(eligibleTotal, v.value);
        couponNote = `Đã áp dụng ${v.code} (${v.type === 'percent' ? `giảm ${v.value}%` : `giảm ${fmtPrice(v.value)}`}).`;
      } else {
        couponNote = `${v.code} yêu cầu ${v.segment === 'Tất cả' ? 'đơn' : `sản phẩm ${v.segment}`} từ ${fmtPrice(v.minOrder)}.`;
      }
    }
  }

  const loyalty = getUserLoyalty(state.currentUser);
  const memberDiscount = loyalty.discountPct > 0 ? Math.round((subtotal - discount) * (loyalty.discountPct / 100)) : 0;
  return { subtotal, discount, memberDiscount, loyalty, total: Math.max(0, subtotal - discount - memberDiscount), couponNote };
}

function updateCartUI() {
  const totalItems = getUserCart().reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartBadge').textContent = totalItems;

  // Ingredient Conflict Checker
  const conflicts = detectCartIngredientConflicts();
  const conflictBox = document.getElementById('cartConflictBox');
  if (conflicts.length) {
    conflictBox.classList.remove('hidden');
    conflictBox.innerHTML = `<div class="font-bold text-amber-900 flex items-center gap-1.5"><i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600"></i> Lưu ý kết hợp hoạt chất</div>` +
      conflicts.map(w => `<p class="leading-relaxed">${w}</p>`).join('');
  } else {
    conflictBox.classList.add('hidden');
  }

  const container = document.getElementById('cartItemsContainer');
  if (!getUserCart().length) {
    container.innerHTML = `<div class="text-center py-12 text-espresso-500 text-sm"><i data-lucide="shopping-bag" class="w-10 h-10 mx-auto mb-2 text-espresso-400"></i>Giỏ hàng của bạn đang trống.</div>`;
  } else {
    container.innerHTML = getUserCart().map((item, idx) => {
      const p = state.products.find(x => x.id === item.productId);
      const v = p?.variants.find(x => x.id === item.variantId);
      if (!p || !v) return '';
      const unitPrice = getEffectivePrice(p, v).price;
      return `
        <div class="p-3 rounded-2xl bg-white border border-cream-200 flex gap-3 items-center">
          <div class="w-16 h-16 rounded-xl bg-cream-50 shrink-0 p-1">${renderProductSVG(p, v.color || p.bottleColor, v)}</div>
          <div class="flex-1 min-w-0">
            <div class="text-xs font-semibold text-espresso-900 truncate">${p.name}</div>
            <div class="text-[11px] text-espresso-500">${p.brand} · ${v.label} (Kho: ${v.stock})</div>
            <div class="flex items-center justify-between mt-2">
              <div class="inline-flex items-center border border-cream-200 rounded-full text-xs">
                <button data-cart-dec="${idx}" class="px-2.5 py-0.5 hover:bg-cream-100 rounded-l-full">-</button>
                <span class="px-2 font-semibold">${item.qty}</span>
                <button data-cart-inc="${idx}" class="px-2.5 py-0.5 hover:bg-cream-100 rounded-r-full">+</button>
              </div>
              <div class="text-xs font-bold text-espresso-900">${fmtPrice(unitPrice * item.qty)}</div>
            </div>
          </div>
          <button data-cart-del="${idx}" class="text-espresso-400 hover:text-red-600 p-1"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
        </div>`;
    }).join('');

    container.querySelectorAll('[data-cart-dec]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.cartDec);
      if (getUserCart()[i].qty > 1) getUserCart()[i].qty--;
      else getUserCart().splice(i, 1);
      saveAppState(); updateCartUI();
    }));
    container.querySelectorAll('[data-cart-inc]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.cartInc);
      const item = getUserCart()[i];
      const p = state.products.find(x => x.id === item.productId);
      const v = p.variants.find(x => x.id === item.variantId);
      if (item.qty < v.stock) { item.qty++; saveAppState(); updateCartUI(); }
      else showToast(`Tồn kho chỉ còn ${v.stock} sản phẩm.`, 'error');
    }));
    container.querySelectorAll('[data-cart-del]').forEach(b => b.addEventListener('click', () => { getUserCart().splice(Number(b.dataset.cartDel), 1); saveAppState(); updateCartUI(); }));
  }

  const { subtotal, discount, memberDiscount, loyalty, total, couponNote } = calculateCartTotals();
  document.getElementById('cartSubtotal').textContent = fmtPrice(subtotal);
  document.getElementById('cartDiscount').textContent = '-' + fmtPrice(discount);
  const memRow = document.getElementById('cartMemberDiscountRow');
  if (memberDiscount > 0) {
    memRow.classList.remove('hidden');
    document.getElementById('cartMemberTierLabel').textContent = `Ưu đãi hạng ${loyalty.tier} (-${loyalty.discountPct}%)`;
    document.getElementById('cartMemberDiscount').textContent = '-' + fmtPrice(memberDiscount);
  } else {
    memRow.classList.add('hidden');
  }
  document.getElementById('cartTotal').textContent = fmtPrice(total);
  const fb = document.getElementById('couponFeedback');
  fb.textContent = couponNote;
  fb.className = `text-[11px] mt-1.5 ${discount > 0 ? 'text-emerald-700 font-medium' : 'text-amber-700'}`;
  if (window.lucide) window.lucide.createIcons();
}


function renderOrderTimeline(status) {
  if (status === 'Đã hủy') {
    return `<div class="px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[11px] font-semibold">Đơn hàng đã bị hủy</div>`;
  }
  const steps = ['Đã đặt', 'Chờ xác nhận', 'Đang giao', 'Hoàn thành'];
  const idxMap = { 'Chờ xác nhận': 1, 'Đang giao': 2, 'Hoàn thành': 3 };
  const activeIdx = idxMap[status] ?? 1;
  return `
    <div class="grid grid-cols-4 gap-1.5 pt-2">
      ${steps.map((st, i) => `
        <div class="text-center">
          <div class="h-1.5 rounded-full ${i <= activeIdx ? 'bg-gold-600' : 'bg-cream-200'}"></div>
          <div class="text-[10px] mt-1 ${i <= activeIdx ? 'text-espresso-900 font-semibold' : 'text-espresso-400'}">${st}</div>
        </div>`).join('')}
    </div>`;
}

function setLookupTab(tab) {
  const isOrder = tab === 'order';
  document.getElementById('lookupOrderPanel').classList.toggle('hidden', !isOrder);
  document.getElementById('lookupBatchPanel').classList.toggle('hidden', isOrder);
  document.getElementById('lookupTabOrderBtn').className = isOrder ? 'py-2 rounded-lg bg-white text-espresso-900 shadow-sm' : 'py-2 rounded-lg text-espresso-500 hover:text-espresso-900';
  document.getElementById('lookupTabBatchBtn').className = !isOrder ? 'py-2 rounded-lg bg-white text-espresso-900 shadow-sm' : 'py-2 rounded-lg text-espresso-500 hover:text-espresso-900';
}

function runOrderLookup(code) {
  const res = document.getElementById('trackOrderResult');
  const o = state.orders.find(x => x.id.toUpperCase() === code.trim().toUpperCase());
  if (!o) {
    res.innerHTML = `<div class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700">Không tìm thấy đơn hàng <strong>${escapeHtml(code)}</strong>. Hãy kiểm tra lại mã đơn.</div>`;
    return;
  }
  res.innerHTML = `
    <div class="p-4 rounded-2xl bg-cream-50 border border-cream-200 space-y-2.5">
      <div class="flex justify-between items-center">
        <div><strong class="text-sm text-espresso-900">${o.id}</strong> · <span class="text-espresso-500">${o.date}</span></div>
        <span class="px-2.5 py-0.5 rounded-full bg-gold-100 text-gold-700 font-semibold">${o.status}</span>
      </div>
      ${renderOrderTimeline(o.status)}
      <div class="pt-2 border-t border-cream-200 text-espresso-700">
        <div><strong>Người nhận:</strong> ${escapeHtml(o.customer)} (${escapeHtml(o.phone)})</div>
        <div><strong>Sản phẩm:</strong> ${o.items.map(i => `${i.name} (${i.variantLabel}) x${i.qty}`).join(', ')}</div>
        <div class="mt-1"><strong>Tổng thanh toán:</strong> <span class="text-gold-700 font-bold">${fmtPrice(o.total)}</span> (${o.payment})</div>
      </div>
    </div>`;
}

function runBatchLookup(code) {
  const res = document.getElementById('checkBatchResult');
  const b = state.batches.find(x => x.code.toUpperCase() === code.trim().toUpperCase());
  if (!b) {
    res.innerHTML = `<div class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700">Không tìm thấy mã lô <strong>${escapeHtml(code)}</strong> trong hệ thống kho chính hãng.</div>`;
    return;
  }
  const p = state.products.find(x => x.id === b.productId);
  const days = daysUntilExpiry(b.exp);
  res.innerHTML = `
    <div class="p-4 rounded-2xl bg-cream-50 border border-gold-300 space-y-2">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">✓ Xác thực chính hãng L'Éclat Beauté</span>
        <span class="font-mono font-bold text-espresso-900">${b.code}</span>
      </div>
      <div class="font-bold text-sm text-espresso-900">${p ? p.name : b.productId} (${b.variantLabel})</div>
      <div class="grid grid-cols-2 gap-2 pt-1">
        <div class="p-2 rounded-lg bg-white border border-cream-200"><div class="text-[10px] text-espresso-400">Ngày sản xuất</div><div class="font-semibold">${b.mfg}</div></div>
        <div class="p-2 rounded-lg bg-white border border-cream-200"><div class="text-[10px] text-espresso-400">Hạn sử dụng</div><div class="font-semibold ${days < 30 ? 'text-red-700' : 'text-emerald-700'}">${b.exp} (còn ${days} ngày)</div></div>
      </div>
    </div>`;
}


function setAccountTab(tab) {
  const isOrders = tab === 'orders';
  document.getElementById('accPanelOrders').classList.toggle('hidden', !isOrders);
  document.getElementById('accPanelProfile').classList.toggle('hidden', isOrders);
  document.getElementById('accTabOrdersBtn').className = isOrders ? 'py-2 rounded-lg bg-white text-espresso-900 shadow-sm' : 'py-2 rounded-lg text-espresso-500 hover:text-espresso-900';
  document.getElementById('accTabProfileBtn').className = !isOrders ? 'py-2 rounded-lg bg-white text-espresso-900 shadow-sm' : 'py-2 rounded-lg text-espresso-500 hover:text-espresso-900';
}

function renderSocialLinksPanel() {
  if (!state.currentUser) return;
  const dbUser = state.users.find(u => u.email.toLowerCase() === state.currentUser.email.toLowerCase());
  const linked = (dbUser && Array.isArray(dbUser.linkedProviders)) ? dbUser.linkedProviders : [state.currentUser.provider || 'Email'];
  const providers = [
    { id: 'Google', label: 'Google Account', color: 'text-espresso-900', badgeBg: 'bg-cream-100' },
    { id: 'Facebook', label: 'Facebook Account', color: 'text-[#1877F2]', badgeBg: 'bg-blue-50' }
  ];
  const box = document.getElementById('socialLinksList');
  if (!box) return;
  box.innerHTML = providers.map(pr => {
    const isLinked = linked.includes(pr.id);
    return `
      <div class="flex items-center justify-between gap-3 p-3 rounded-xl border border-cream-200 bg-cream-50">
        <div>
          <div class="font-semibold text-xs ${pr.color}">${pr.label}</div>
          <div class="text-[11px] ${isLinked ? 'text-emerald-700 font-medium' : 'text-espresso-400'}">${isLinked ? '✓ Đã liên kết với tài khoản này' : 'Chưa liên kết'}</div>
        </div>
        <button type="button" data-link-provider="${pr.id}" class="px-3.5 py-1.5 rounded-full text-xs font-semibold ${isLinked ? 'border border-red-200 bg-red-50 text-red-700 hover:bg-red-100' : 'bg-espresso-900 text-cream-50 hover:bg-gold-600'}">
          ${isLinked ? 'Hủy liên kết' : 'Liên kết ngay'}
        </button>
      </div>`;
  }).join('');

  box.querySelectorAll('[data-link-provider]').forEach(btn => btn.addEventListener('click', () => {
    const prov = btn.dataset.linkProvider;
    const u = state.users.find(x => x.email.toLowerCase() === state.currentUser.email.toLowerCase());
    if (!u) return;
    if (!Array.isArray(u.linkedProviders)) u.linkedProviders = [u.provider || 'Email'];
    const idx = u.linkedProviders.indexOf(prov);
    if (idx >= 0) {
      if (u.linkedProviders.length <= 1) { showToast('Cần giữ ít nhất 1 phương thức đăng nhập.', 'error'); return; }
      u.linkedProviders.splice(idx, 1);
      showToast(`Đã hủy liên kết ${prov}.`);
    } else {
      u.linkedProviders.push(prov);
      showToast(`Đã liên kết tài khoản với ${prov} thành công!`);
    }
    state.currentUser.linkedProviders = [...u.linkedProviders];
    saveAppState();
    saveSession();
    syncUserToGoogleSheet(u, 'LINK_' + prov.toUpperCase());
    renderSocialLinksPanel();
  }));
}

function renderAccountModal() {
  if (!state.currentUser) return;
  document.getElementById('accUserName').textContent = state.currentUser.name;
  const badge = document.getElementById('accUserRoleBadge');
  if (isAdmin()) {
    badge.textContent = 'Quản trị viên (Admin)';
    badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-espresso-900 text-gold-300';
  } else {
    badge.textContent = 'Khách hàng';
    badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gold-100 text-gold-700';
  }
  document.getElementById('accUserMeta').textContent = `${state.currentUser.email} · Đăng nhập qua ${state.currentUser.provider}`;
  const dbU = state.users.find(u => u.email.toLowerCase() === state.currentUser.email.toLowerCase());
  if (document.getElementById('profName')) {
    document.getElementById('profName').value = (dbU && dbU.name) || state.currentUser.name || '';
    document.getElementById('profPhone').value = (dbU && dbU.phone) || state.currentUser.phone || '';
    document.getElementById('profAddress').value = (dbU && dbU.address) || state.currentUser.address || '';
    document.getElementById('profNewPassword').value = '';
  }
  renderSocialLinksPanel();

  // Loyalty Card
  const loy = getUserLoyalty(state.currentUser);
  const pct = Math.min(100, Math.round((loy.points / loy.nextPts) * 100));
  document.getElementById('loyaltyCardBox').innerHTML = `
    <div class="flex items-center justify-between">
      <div>
        <div class="text-[10px] uppercase tracking-widest text-gold-300">Hạng thành viên</div>
        <div class="font-serif-display text-lg font-bold text-white">${loy.tier}</div>
      </div>
      <div class="text-right">
        <div class="text-xl font-bold text-gold-300">${loy.points} điểm</div>
        <div class="text-[11px] text-cream-200/80">${loy.discountPct > 0 ? `Đang hưởng giảm thêm ${loy.discountPct}% mọi đơn` : 'Tích 10.000đ = 1 điểm'}</div>
      </div>
    </div>
    <div class="w-full h-2 rounded-full bg-espresso-700 overflow-hidden"><div class="h-full gold-gradient" style="width:${pct}%"></div></div>
    <div class="text-[11px] text-cream-200/80">${loy.nextTier === 'Tối đa' ? 'Bạn đã đạt hạng cao nhất VIP Platinum!' : `Còn ${Math.max(0, loy.nextPts - loy.points)} điểm nữa để lên hạng ${loy.nextTier}`}</div>
  `;

  const box = document.getElementById('accountOrderHistory');
  const currentEmail = (state.currentUser.email || '').toLowerCase();
  const userOrders = state.orders.filter(o => (o.customerEmail || '').toLowerCase() === currentEmail);

  if (!userOrders.length) {
    box.innerHTML = '<p class="text-sm text-espresso-500">Bạn chưa có đơn hàng nào. Hãy thêm sản phẩm vào giỏ và đặt hàng thử nhé!</p>';
    return;
  }
  box.innerHTML = userOrders.map(o => `
    <div class="p-4 rounded-2xl bg-white border border-cream-200 text-xs space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div><strong class="text-espresso-900">${o.id}</strong> · <span class="text-espresso-500">${o.date}</span></div>
        <span class="px-2.5 py-0.5 rounded-full font-semibold ${o.status === 'Hoàn thành' ? 'bg-emerald-50 text-emerald-700' : 'bg-gold-100 text-gold-700'}">${o.status}</span>
      </div>
      <div class="text-espresso-700">${o.items.map(it => `${it.name} (${it.variantLabel}) x${it.qty}`).join(', ')}</div>
      ${renderOrderTimeline(o.status)}
      <div class="flex justify-between pt-2 border-t border-cream-100 text-espresso-500">
        <span>${o.payment}</span>
        <strong class="text-sm text-gold-700">${fmtPrice(o.total)}</strong>
      </div>
    </div>`).join('');
}

// =========================================================================
// 10. ADMIN DASHBOARD (FLASH SALE TOGGLE, CSV EXPORT, INVOICE PRINT)
// =========================================================================
function switchAdminTab(tab) {
  if (!isAdmin()) return;
  state.adminTab = tab;
  document.getElementById('adminTabOverview').classList.toggle('hidden', tab !== 'overview');
  document.getElementById('adminTabProducts').classList.toggle('hidden', tab !== 'products');
  document.getElementById('adminTabFlashSale').classList.toggle('hidden', tab !== 'flashsale');
  document.getElementById('adminTabBatches').classList.toggle('hidden', tab !== 'batches');
  document.getElementById('adminTabOrders').classList.toggle('hidden', tab !== 'orders');
  document.getElementById('adminTabVouchers').classList.toggle('hidden', tab !== 'vouchers');
  document.getElementById('adminTabUsers').classList.toggle('hidden', tab !== 'users');

  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    const active = btn.dataset.adminTab === tab;
    btn.className = `admin-tab-btn px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 ${active ? 'bg-espresso-900 text-cream-50' : 'bg-white border border-cream-200 text-espresso-700'}`;
  });
  renderAdminView();
}

function openInvoiceModal(orderId) {
  const o = state.orders.find(x => x.id === orderId);
  if (!o) return;
  document.getElementById('invoicePrintArea').innerHTML = `
    <div class="flex justify-between items-start border-b border-cream-200 pb-4">
      <div>
        <div class="font-serif-display text-xl font-bold text-espresso-900">L'Éclat Beauté</div>
        <div class="text-espresso-500">Mỹ phẩm chính hãng · 128 Nguyễn Huệ, Q.1, TP.HCM</div>
      </div>
      <div class="text-right">
        <div class="font-bold text-sm">PHIẾU GIAO HÀNG</div>
        <div class="font-mono font-semibold text-gold-700">${o.id}</div>
        <div class="text-espresso-500">Ngày: ${o.date}</div>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-4 bg-cream-50 p-3.5 rounded-xl border border-cream-200">
      <div><strong>Người nhận:</strong> ${escapeHtml(o.customer)}<br/><strong>SĐT:</strong> ${escapeHtml(o.phone)}</div>
      <div><strong>Địa chỉ:</strong> ${escapeHtml(o.address)}<br/><strong>Thanh toán:</strong> ${escapeHtml(o.payment)}</div>
    </div>
    <table class="w-full text-left border-collapse">
      <thead><tr class="border-b border-cream-200 text-espresso-500"><th class="py-2">Sản phẩm</th><th class="py-2 text-center">SL</th><th class="py-2 text-right">Thành tiền</th></tr></thead>
      <tbody>
        ${o.items.map(i => `<tr class="border-b border-cream-100"><td class="py-2">${escapeHtml(i.name)} (${escapeHtml(i.variantLabel)})</td><td class="py-2 text-center">${i.qty}</td><td class="py-2 text-right font-semibold">${fmtPrice(i.price * i.qty)}</td></tr>`).join('')}
      </tbody>
    </table>
    ${o.giftWrap ? `<div class="p-3 rounded-xl bg-gold-100/50 border border-gold-300 text-espresso-900"><strong>🎁 Gói quà cao cấp (+30.000đ)</strong>${o.giftNote ? `<div class="italic mt-1">Thiệp chúc: "${escapeHtml(o.giftNote)}"</div>` : ''}</div>` : ''}
    <div class="flex justify-end pt-2">
      <div class="w-56 space-y-1 text-right">
        <div class="flex justify-between text-espresso-500"><span>Giảm giá:</span><span>-${fmtPrice(o.discount || 0)}</span></div>
        <div class="flex justify-between text-sm font-bold text-espresso-900 border-t border-cream-200 pt-1"><span>Tổng thu:</span><span class="text-gold-700">${fmtPrice(o.total)}</span></div>
      </div>
    </div>`;
  document.getElementById('invoiceModal').classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function renderAdminView() {
  if (!isAdmin()) return;
  const nearExpiry = state.batches.filter(b => daysUntilExpiry(b.exp) < 30);
  document.getElementById('nearExpiryBadge').textContent = nearExpiry.length;

  const totalRev = state.orders.filter(o => o.status !== 'Đã hủy').reduce((s, o) => s + o.total, 0);
  const totalStock = state.products.reduce((s, p) => s + p.variants.reduce((vs, v) => vs + v.stock, 0), 0);

  document.getElementById('adminKpis').innerHTML = `
    <div class="p-4 rounded-2xl bg-white border border-cream-200"><div class="text-xs text-espresso-500">Tổng doanh thu</div><div class="font-serif-display text-2xl font-bold text-gold-700 mt-1">${fmtPrice(totalRev)}</div></div>
    <div class="p-4 rounded-2xl bg-white border border-cream-200"><div class="text-xs text-espresso-500">Tổng đơn hàng</div><div class="font-serif-display text-2xl font-bold text-espresso-900 mt-1">${state.orders.length}</div></div>
    <div class="p-4 rounded-2xl bg-white border border-cream-200"><div class="text-xs text-espresso-500">Sản phẩm / Tồn kho</div><div class="font-serif-display text-2xl font-bold text-espresso-900 mt-1">${state.products.length} <span class="text-sm font-normal text-espresso-500">(${totalStock} sp)</span></div></div>
    <div class="p-4 rounded-2xl bg-red-50 border border-red-200"><div class="text-xs text-red-700 font-semibold">Cảnh báo cận date (&lt; 30 ngày)</div><div class="font-serif-display text-2xl font-bold text-red-700 mt-1">${nearExpiry.length} lô hàng</div></div>
  `;

  document.getElementById('overviewExpiryList').innerHTML = nearExpiry.length ? nearExpiry.map(b => {
    const p = state.products.find(x => x.id === b.productId);
    const days = daysUntilExpiry(b.exp);
    return `
      <div class="p-3 rounded-xl bg-red-50/70 border border-red-200 text-xs flex justify-between items-center gap-2">
        <div>
          <div class="font-semibold text-espresso-900">${p ? p.name : b.productId}</div>
          <div class="text-espresso-500">${b.code} · ${b.variantLabel} · ${b.flashSale ? '<strong class="text-emerald-700">Đang Flash Sale</strong>' : 'Chưa xả kho'}</div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-red-600 text-white font-bold shrink-0">Còn ${days} ngày</span>
      </div>`;
  }).join('') : '<p class="text-xs text-espresso-500">Không có lô hàng cận date.</p>';

  const segRev = { 'Bình dân': 0, 'Trung cấp': 0, 'Cao cấp': 0 };
  state.orders.filter(o => o.status !== 'Đã hủy').forEach(o => {
    o.items.forEach(it => { if (segRev[it.segment] !== undefined) segRev[it.segment] += it.price * it.qty; });
  });

  const ctx = document.getElementById('revenueSegmentChart');
  if (ctx && window.Chart) {
    if (state.revenueChart) state.revenueChart.destroy();
    state.revenueChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Bình dân', 'Trung cấp', 'Cao cấp'],
        datasets: [{ label: 'Doanh thu (VNĐ)', data: [segRev['Bình dân'], segRev['Trung cấp'], segRev['Cao cấp']], backgroundColor: ['#DFC385', '#C59B49', '#2C1E16'], borderRadius: 10 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => (v / 1000000).toFixed(1) + 'tr' } } } }
    });
  }

  document.getElementById('adminProductTableBody').innerHTML = state.products.map(p => {
    const stockSum = p.variants.reduce((s, v) => s + v.stock, 0);
    return `
      <tr class="hover:bg-cream-50">
        <td class="p-3.5"><div class="font-semibold text-espresso-900">${p.name}</div><div class="text-xs text-espresso-500">${p.brand} · ${p.origin}</div></td>
        <td class="p-3.5"><span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${segmentBadgeClass(p.segment)}">${p.segment}</span></td>
        <td class="p-3.5 text-espresso-700">${p.category}</td>
        <td class="p-3.5 text-xs text-espresso-600">${p.variants.map(v => `${v.label} (${v.stock})`).join(', ')} · <strong>Tổng: ${stockSum}</strong></td>
        <td class="p-3.5 font-semibold text-espresso-900">${fmtPrice(p.variants[0].price)}</td>
        <td class="p-3.5 text-right"><button data-edit-prod="${p.id}" class="text-xs font-semibold text-gold-600 hover:underline">Sửa</button></td>
      </tr>`;
  }).join('');
  document.querySelectorAll('[data-edit-prod]').forEach(btn => btn.addEventListener('click', () => openAdminProductModal(btn.dataset.editProd)));

  const batchList = state.filterNearExpiryOnly ? nearExpiry : state.batches;
  document.getElementById('adminBatchTableBody').innerHTML = batchList.map(b => {
    const p = state.products.find(x => x.id === b.productId);
    const days = daysUntilExpiry(b.exp);
    const isNear = days < 30;
    return `
      <tr class="${isNear ? 'bg-red-50/70' : 'hover:bg-cream-50'}">
        <td class="p-3.5 font-mono text-xs font-semibold">${escapeHtml(b.code)}</td>
        <td class="p-3.5"><div class="font-semibold text-espresso-900">${p ? p.name : b.productId}</div><div class="text-xs text-espresso-500">${b.variantLabel}</div></td>
        <td class="p-3.5 font-semibold">${b.qty}</td>
        <td class="p-3.5 font-semibold ${isNear ? 'text-red-700' : 'text-espresso-900'}">${b.exp}</td>
        <td class="p-3.5">${isNear ? `<span class="px-2.5 py-1 rounded-full bg-red-600 text-white text-xs font-bold">Cận date: ${days} ngày</span>` : `<span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">An toàn (${days} ngày)</span>`}</td>
        <td class="p-3.5 text-right">
          ${isNear
            ? `<button data-toggle-fs="${b.id}" class="px-3 py-1 rounded-full text-xs font-semibold ${b.flashSale ? 'bg-espresso-900 text-gold-300' : 'bg-red-600 text-white hover:bg-red-700'}">${b.flashSale ? 'Đang Flash Sale (Tắt)' : 'Đẩy Flash Sale -40%'}</button>`
            : '<span class="text-xs text-espresso-400">—</span>'}
        </td>
      </tr>`;
  }).join('');
  document.querySelectorAll('[data-toggle-fs]').forEach(btn => btn.addEventListener('click', () => {
    const b = state.batches.find(x => x.id === btn.dataset.toggleFs);
    if (b) {
      b.flashSale = !b.flashSale;
      const fsProd = state.products.find(x => x.id === b.productId);
      if (b.flashSale && fsProd) {
        let existingFs = state.flashSales.find(x => x.productId === b.productId);
        if (existingFs) { existingFs.active = true; existingFs.endDate = b.exp; }
        else state.flashSales.unshift({ id: 'fs-' + Date.now(), productId: b.productId, discountPct: 40, label: 'Xả lô cận date', endDate: b.exp, active: true });
        const eff = getEffectivePrice(fsProd, fsProd.variants[0]);
        pushWishlistSaleNotification(fsProd, `Đợt Flash Sale xả lô cận date (-40%) vừa mở — giá chỉ còn ${fmtPrice(eff.price)}!`);
        showToast('Đã đẩy lô cận date lên Flash Sale ngoài trang chủ!');
      } else {
        state.flashSales = state.flashSales.filter(x => x.productId !== b.productId);
        showToast('Đã gỡ khỏi Flash Sale.');
      }
      renderAdminView();
      saveAppState();
      renderFlashSaleSection();
    }
  }));

  document.getElementById('adminOrderTableBody').innerHTML = state.orders.map((o, idx) => `
    <tr class="hover:bg-cream-50">
      <td class="p-3.5 font-semibold text-espresso-900">${o.id}<div class="text-[11px] text-espresso-400 font-normal">${o.date}</div></td>
      <td class="p-3.5"><div>${escapeHtml(o.customer)}</div><div class="text-[11px] text-espresso-500">${escapeHtml(o.phone)}</div></td>
      <td class="p-3.5 text-xs text-espresso-700 max-w-xs">${o.items.map(i => `${i.name} (${i.variantLabel}) x${i.qty}`).join('<br>')}</td>
      <td class="p-3.5 text-xs">${o.payment}</td>
      <td class="p-3.5 font-bold text-gold-700">${fmtPrice(o.total)}</td>
      <td class="p-3.5">
        <select data-order-status="${idx}" class="px-2.5 py-1 rounded-lg border border-cream-200 text-xs font-semibold bg-white">
          ${['Chờ xác nhận', 'Đang giao', 'Hoàn thành', 'Đã hủy'].map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
        </select>
      </td>
      <td class="p-3.5 text-right">
        <button data-print-order="${o.id}" class="px-2.5 py-1 rounded-lg border border-cream-300 text-xs font-semibold hover:border-gold-500">Phiếu giao</button>
      </td>
    </tr>`).join('');

  document.querySelectorAll('[data-order-status]').forEach(sel => sel.addEventListener('change', () => {
    const order = state.orders[Number(sel.dataset.orderStatus)];
    const prevStatus = order.status;
    const nextStatus = sel.value;
    if (prevStatus !== 'Đã hủy' && nextStatus === 'Đã hủy') {
      order.items.forEach(it => {
        const p = state.products.find(x => x.id === it.productId);
        const v = p?.variants.find(x => x.label === it.variantLabel) || p?.variants[0];
        if (v) v.stock += Number(it.qty || 0);
      });
      showToast(`Đã hủy đơn ${order.id} và hoàn trả tồn kho.`);
    } else if (prevStatus === 'Đã hủy' && nextStatus !== 'Đã hủy') {
      for (const it of order.items) {
        const p = state.products.find(x => x.id === it.productId);
        const v = p?.variants.find(x => x.label === it.variantLabel) || p?.variants[0];
        if (v && v.stock < Number(it.qty || 0)) {
          showToast(`Không đủ tồn kho để khôi phục "${it.name}" (còn ${v.stock}).`, 'error');
          sel.value = prevStatus;
          return;
        }
      }
      order.items.forEach(it => {
        const p = state.products.find(x => x.id === it.productId);
        const v = p?.variants.find(x => x.label === it.variantLabel) || p?.variants[0];
        if (v) v.stock = Math.max(0, v.stock - Number(it.qty || 0));
      });
      showToast(`Đã khôi phục đơn ${order.id} và trừ lại tồn kho.`);
    } else {
      showToast('Đã cập nhật trạng thái đơn hàng.');
    }
    order.status = nextStatus;
    saveAppState();
    renderCatalog();
    renderAdminView();
  }));
  document.querySelectorAll('[data-print-order]').forEach(btn => btn.addEventListener('click', () => openInvoiceModal(btn.dataset.printOrder)));

  // Vouchers Table
  const vBody = document.getElementById('adminVoucherTableBody');
  if (vBody) {
    vBody.innerHTML = state.vouchers.map((v, idx) => `
      <tr class="hover:bg-cream-50">
        <td class="p-3.5 font-mono font-bold text-espresso-900">${escapeHtml(v.code)}</td>
        <td class="p-3.5 font-semibold text-gold-700">${v.type === 'percent' ? `${v.value}%` : fmtPrice(v.value)}</td>
        <td class="p-3.5">${fmtPrice(v.minOrder)}</td>
        <td class="p-3.5">${v.segment}</td>
        <td class="p-3.5"><span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${v.active ? 'bg-emerald-50 text-emerald-700' : 'bg-cream-200 text-espresso-500'}">${v.active ? 'Đang bật' : 'Đã tắt'}</span></td>
        <td class="p-3.5 text-right space-x-2">
          <button data-toggle-voucher="${idx}" class="text-xs font-semibold text-gold-600 hover:underline">${v.active ? 'Tắt' : 'Bật'}</button>
          <button data-del-voucher="${idx}" class="text-xs font-semibold text-red-600 hover:underline">Xóa</button>
        </td>
      </tr>`).join('');
    vBody.querySelectorAll('[data-toggle-voucher]').forEach(btn => btn.addEventListener('click', () => {
      const i = Number(btn.dataset.toggleVoucher);
      state.vouchers[i].active = !state.vouchers[i].active;
      saveAppState();
      renderAdminView();
      updateCartUI();
      showToast(`Đã ${state.vouchers[i].active ? 'bật' : 'tắt'} mã ${state.vouchers[i].code}.`);
    }));
    vBody.querySelectorAll('[data-del-voucher]').forEach(btn => btn.addEventListener('click', () => {
      const i = Number(btn.dataset.delVoucher);
      const code = state.vouchers[i].code;
      state.vouchers.splice(i, 1);
      saveAppState();
      renderAdminView();
      updateCartUI();
      showToast(`Đã xóa mã ${code}.`);
    }));
  }



  // Admin Flash Sale Tab Table & Product Dropdown
  const fsSel = document.getElementById('fsProductSelect');
  if (fsSel) {
    const prevVal = fsSel.value;
    fsSel.innerHTML = state.products.map(p => `<option value="${p.id}">${p.brand} — ${p.name} (${fmtPrice(p.variants[0].price)})</option>`).join('');
    if (prevVal) fsSel.value = prevVal;
  }
  const fsBody = document.getElementById('adminFlashSaleTableBody');
  if (fsBody) {
    fsBody.innerHTML = state.flashSales.length ? state.flashSales.map(fs => {
      const p = state.products.find(x => x.id === fs.productId);
      if (!p) return '';
      const basePrice = p.variants[0].price;
      const salePrice = Math.round(basePrice * (100 - fs.discountPct) / 100);
      return `
        <tr class="hover:bg-cream-50">
          <td class="p-3.5"><div class="font-semibold text-espresso-900">${escapeHtml(p.name)}</div><div class="text-xs text-espresso-500">${escapeHtml(p.brand)}</div></td>
          <td class="p-3.5"><span class="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 font-bold text-xs">-${fs.discountPct}%</span></td>
          <td class="p-3.5 text-xs"><span class="line-through text-espresso-400">${fmtPrice(basePrice)}</span> → <strong class="text-red-700 text-sm">${fmtPrice(salePrice)}</strong></td>
          <td class="p-3.5 text-xs"><div class="font-medium text-espresso-900">${escapeHtml(fs.label)}</div><div class="text-espresso-500">Hạn: ${fs.endDate}</div></td>
          <td class="p-3.5"><span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${fs.active ? 'bg-emerald-50 text-emerald-700' : 'bg-cream-200 text-espresso-500'}">${fs.active ? 'Đang chạy' : 'Tạm tắt'}</span></td>
          <td class="p-3.5 text-right space-x-2 whitespace-nowrap">
            <button data-fs-edit="${fs.id}" class="text-xs font-semibold text-gold-600 hover:underline">Sửa</button>
            <button data-fs-toggle="${fs.id}" class="text-xs font-semibold text-espresso-700 hover:underline">${fs.active ? 'Tắt' : 'Bật'}</button>
            <button data-fs-del="${fs.id}" class="text-xs font-semibold text-red-600 hover:underline">Xóa</button>
          </td>
        </tr>`;
    }).join('') : '<tr><td colspan="6" class="p-6 text-center text-xs text-espresso-500">Chưa có sản phẩm Flash Sale nào. Hãy chọn sản phẩm ở biểu mẫu phía trên để thêm mới.</td></tr>';

    fsBody.querySelectorAll('[data-fs-edit]').forEach(btn => btn.addEventListener('click', () => {
      const item = state.flashSales.find(x => x.id === btn.dataset.fsEdit);
      if (!item) return;
      document.getElementById('fsEditId').value = item.id;
      document.getElementById('fsProductSelect').value = item.productId;
      document.getElementById('fsDiscountPct').value = item.discountPct;
      document.getElementById('fsLabel').value = item.label;
      document.getElementById('fsEndDate').value = item.endDate;
      document.getElementById('fsSubmitBtn').textContent = 'Lưu cập nhật Flash Sale';
      document.getElementById('fsCancelEditBtn').classList.remove('hidden');
      document.getElementById('flashSaleForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
    fsBody.querySelectorAll('[data-fs-toggle]').forEach(btn => btn.addEventListener('click', () => {
      const item = state.flashSales.find(x => x.id === btn.dataset.fsToggle);
      if (!item) return;
      item.active = !item.active;
      saveAppState(); renderAdminView(); renderFlashSaleSection(); renderCatalog(); updateCartUI();
      showToast(item.active ? 'Đã bật lại sản phẩm Flash Sale.' : 'Đã tạm tắt sản phẩm Flash Sale.');
    }));
    fsBody.querySelectorAll('[data-fs-del]').forEach(btn => btn.addEventListener('click', () => {
      state.flashSales = state.flashSales.filter(x => x.id !== btn.dataset.fsDel);
      saveAppState(); renderAdminView(); renderFlashSaleSection(); renderCatalog(); updateCartUI();
      showToast('Đã xóa sản phẩm khỏi Flash Sale.');
    }));
  }

  // Users Database Table & Google Sheets Status
  const uBody = document.getElementById('adminUserTableBody');
  if (uBody) {
    const whInput = document.getElementById('sheetWebhookInput');
    const whStatus = document.getElementById('sheetSyncStatus');
    if (whInput && !whInput.value && state.sheetWebhookUrl) whInput.value = state.sheetWebhookUrl;
    if (whStatus) {
      if (state.sheetWebhookUrl) {
        whStatus.textContent = 'Đã kết nối Google Sheets';
        whStatus.className = 'px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold';
      } else {
        whStatus.textContent = 'Chưa cấu hình URL';
        whStatus.className = 'px-2.5 py-0.5 rounded-full bg-cream-100 text-espresso-600 font-semibold';
      }
    }
    uBody.innerHTML = state.users.map(u => {
      const wlCount = getUserWishlist(u.email.toLowerCase()).length;
      return `
        <tr class="hover:bg-cream-50">
          <td class="p-3.5"><div class="font-semibold text-espresso-900">${escapeHtml(u.name)}</div><div class="text-xs text-espresso-500">${escapeHtml(u.email)}</div></td>
          <td class="p-3.5 text-xs">${u.phone || '—'}</td>
          <td class="p-3.5"><span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${u.role === 'admin' ? 'bg-espresso-900 text-gold-300' : 'bg-gold-100 text-gold-700'}">${u.role === 'admin' ? 'Admin' : 'Khách hàng'}</span></td>
          <td class="p-3.5 text-xs font-medium">${u.provider || 'Email'}</td>
          <td class="p-3.5 text-xs font-semibold text-espresso-900">${wlCount} SP</td>
          <td class="p-3.5 text-xs text-espresso-500">${u.lastLogin || u.createdAt || '—'}</td>
        </tr>`;
    }).join('');
  }

  if (window.lucide) window.lucide.createIcons();
}

function openAdminProductModal(prodId = null) {
  if (!isAdmin()) return;
  const p = prodId ? state.products.find(x => x.id === prodId) : null;
  document.getElementById('adminProductModalTitle').textContent = p ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới';
  document.getElementById('apId').value = p ? p.id : '';
  document.getElementById('apName').value = p ? p.name : '';
  document.getElementById('apBrand').value = p ? p.brand : '';
  document.getElementById('apSegment').value = p ? p.segment : 'Bình dân';
  document.getElementById('apCategory').value = p ? p.category : 'Chăm sóc da';
  document.getElementById('apOrigin').value = p ? p.origin : 'Pháp';

  const pickerRow = document.getElementById('apVariantPickerRow');
  const pickerSel = document.getElementById('apVariantSelect');
  const loadVarFields = (v) => {
    document.getElementById('apVariantLabel').value = v ? v.label : '50ml';
    document.getElementById('apPrice').value = v ? v.price : 350000;
    document.getElementById('apOriginalPrice').value = v ? v.originalPrice : 420000;
    document.getElementById('apStock').value = v ? v.stock : 25;
  };
  if (p && p.variants.length) {
    pickerRow.classList.remove('hidden');
    pickerSel.innerHTML = p.variants.map((v, idx) => `<option value="${idx}">Biến thể ${idx + 1}: ${escapeHtml(v.label)} (${fmtPrice(v.price)} · Kho: ${v.stock})</option>`).join('');
    pickerSel.value = '0';
    pickerSel.onchange = () => loadVarFields(p.variants[Number(pickerSel.value)]);
    loadVarFields(p.variants[0]);
  } else {
    pickerRow.classList.add('hidden');
    pickerSel.innerHTML = '';
    loadVarFields(null);
  }

  document.getElementById('apIngredients').value = p ? p.ingredients : 'Aqua, Glycerin, Niacinamide, Panthenol';
  document.getElementById('apImageUrl').value = p && p.imageUrl && !p.imageUrl.startsWith('data:') ? p.imageUrl : '';
  document.getElementById('apImageFile').value = '';
  state.tempUploadedImage = p && p.imageUrl ? p.imageUrl : '';
  document.getElementById('adminProductModal').classList.remove('hidden');
}

// =========================================================================
// 11. EVENT LISTENERS & INITIALIZATION
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  restoreAppState();
  restoreSession();
  updateWishlistBadge();
  updateAuthUI();
  populateFilterOptions();
  renderFlashSaleSection();
  renderCatalog();
  updateCartUI();

  // Auth Modal
  document.getElementById('accountBtn').addEventListener('click', () => {
    if (!state.currentUser) { setAuthTab('login'); document.getElementById('authModal').classList.remove('hidden'); }
    else { renderAccountModal(); document.getElementById('accountModal').classList.remove('hidden'); }
  });
  document.getElementById('closeAuthModalBtn').addEventListener('click', () => document.getElementById('authModal').classList.add('hidden'));
  document.getElementById('authTabLoginBtn').addEventListener('click', () => setAuthTab('login'));
  document.getElementById('authTabRegisterBtn').addEventListener('click', () => setAuthTab('register'));
  document.getElementById('fillAdminBtn').addEventListener('click', () => { document.getElementById('loginEmail').value = 'admin@leclat.vn'; document.getElementById('loginPassword').value = 'Admin@123'; });
  document.getElementById('fillCustomerBtn').addEventListener('click', () => { document.getElementById('loginEmail').value = 'khachhang@leclat.vn'; document.getElementById('loginPassword').value = '123456'; });

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const hashed = hashPassword(password);
    const found = state.users.find(u => u.email.toLowerCase() === email && (u.password === hashed || u.password === password));
    const errEl = document.getElementById('loginErrorMsg');
    if (!found) { errEl.textContent = 'Email hoặc mật khẩu không chính xác.'; errEl.classList.remove('hidden'); return; }
    errEl.classList.add('hidden');
    loginUser(found);
  });

  document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const errEl = document.getElementById('regErrorMsg');
    if (name.length < 2) { errEl.textContent = 'Vui lòng nhập họ tên hợp lệ (tối thiểu 2 ký tự).'; errEl.classList.remove('hidden'); return; }
    if (phone && !isValidVNPhone(phone)) { errEl.textContent = 'Số điện thoại không hợp lệ (chỉ gồm chữ số, 9–11 số, bắt đầu bằng 0 hoặc +84).'; errEl.classList.remove('hidden'); return; }
    if (password.length < 6) { errEl.textContent = 'Mật khẩu phải có ít nhất 6 ký tự.'; errEl.classList.remove('hidden'); return; }
    if (state.users.some(u => u.email.toLowerCase() === email)) { errEl.textContent = 'Email này đã được đăng ký.'; errEl.classList.remove('hidden'); return; }
    errEl.classList.add('hidden');
    const newUser = { id: 'u-' + Date.now(), name, email, phone, password: hashPassword(password), role: 'customer', provider: 'Email', bonusPoints: 20 };
    loginUser(newUser, 'REGISTER');
  });

  document.getElementById('googleLoginBtn').addEventListener('click', () => loginUser({ id: 'u-google', name: 'Khách hàng Google', email: 'khachhang.google@gmail.com', phone: '0909112233', role: 'customer', provider: 'Google', bonusPoints: 30 }));
  document.getElementById('facebookLoginBtn').addEventListener('click', () => loginUser({ id: 'u-facebook', name: 'Khách hàng Facebook', email: 'khachhang.fb@facebook.com', phone: '0909445566', role: 'customer', provider: 'Facebook', bonusPoints: 30 }));
  document.getElementById('logoutBtn').addEventListener('click', logoutUser);

  // Wishlist & Compare
  document.getElementById('wishlistBtn').addEventListener('click', () => {
    if (!state.currentUser) {
      state.pendingAfterLogin = () => { renderWishlistModal(); document.getElementById('wishlistModal').classList.remove('hidden'); };
      setAuthTab('login');
      document.getElementById('authModal').classList.remove('hidden');
      showToast('Vui lòng đăng nhập để xem danh sách yêu thích!', 'error');
      return;
    }
    renderWishlistModal();
    document.getElementById('wishlistModal').classList.remove('hidden');
  });
  document.getElementById('closeWishlistModalBtn').addEventListener('click', () => document.getElementById('wishlistModal').classList.add('hidden'));
  document.getElementById('notifBtn').addEventListener('click', () => { renderNotifModal(); document.getElementById('notifModal').classList.remove('hidden'); });
  document.getElementById('closeNotifModalBtn').addEventListener('click', () => document.getElementById('notifModal').classList.add('hidden'));
  document.getElementById('markAllNotifReadBtn').addEventListener('click', () => { getUserNotifications().forEach(n => n.read = true); saveAppState(); updateNotifBadge(); renderNotifModal(); });
  document.getElementById('openCompareModalBtn').addEventListener('click', renderCompareModal);
  document.getElementById('clearCompareBtn').addEventListener('click', () => { state.compareIds = []; updateCompareBar(); renderCatalog(); });
  document.getElementById('closeCompareModalBtn').addEventListener('click', () => document.getElementById('compareModal').classList.add('hidden'));

  // Nav & Views
  document.getElementById('logoBtn').addEventListener('click', () => { switchView('storefront'); resetAllFilters(); });
  document.querySelectorAll('.nav-cat-btn').forEach(btn => btn.addEventListener('click', () => { switchView('storefront'); state.filters.category = btn.dataset.navCat; syncFilterInputs(); renderCatalog(); document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' }); }));
  document.getElementById('navBrandsBtn').addEventListener('click', () => { switchView('storefront'); setTimeout(() => document.getElementById('brandsSection').scrollIntoView({ behavior: 'smooth' }), 60); });
  document.getElementById('mobileBrandsBtn').addEventListener('click', () => { switchView('storefront'); document.getElementById('mobileMenuPanel').classList.add('hidden'); setTimeout(() => document.getElementById('brandsSection').scrollIntoView({ behavior: 'smooth' }), 60); });
  document.getElementById('navRoutineBtn').addEventListener('click', () => switchView('routine'));
  document.getElementById('heroRoutineBtn').addEventListener('click', () => switchView('routine'));
  document.getElementById('mobileRoutineBtn').addEventListener('click', () => { document.getElementById('mobileMenuPanel').classList.add('hidden'); switchView('routine'); });
  document.getElementById('backFromRoutineBtn').addEventListener('click', () => switchView('storefront'));
  document.getElementById('heroExploreBtn').addEventListener('click', () => document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' }));
  document.getElementById('adminToggleBtn').addEventListener('click', () => switchView('admin'));
  document.getElementById('mobileAdminBtn').addEventListener('click', () => { document.getElementById('mobileMenuPanel').classList.add('hidden'); switchView('admin'); });
  document.getElementById('backFromAdminBtn').addEventListener('click', () => switchView('storefront'));
  document.getElementById('mobileMenuBtn').addEventListener('click', () => document.getElementById('mobileMenuPanel').classList.toggle('hidden'));

  // Quick Brand & Segment
  document.querySelectorAll('[data-brand-quick]').forEach(btn => btn.addEventListener('click', () => { state.filters.brand = btn.dataset.brandQuick; state.filters.segment = 'Tất cả'; syncFilterInputs(); renderCatalog(); document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' }); }));
  document.querySelectorAll('[data-segment-quick]').forEach(btn => btn.addEventListener('click', () => { state.filters.segment = btn.dataset.segmentQuick; state.filters.brand = 'Tất cả'; syncFilterInputs(); renderCatalog(); document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' }); }));

  // Search & Filters
  const handleSearch = (val) => { state.filters.search = val; document.getElementById('clearSearchBtn').classList.toggle('hidden', !val); if (state.view !== 'storefront') switchView('storefront'); renderCatalog(); };
  document.getElementById('globalSearchInput').addEventListener('input', (e) => handleSearch(e.target.value));
  document.getElementById('mobileSearchInput').addEventListener('input', (e) => handleSearch(e.target.value));
  document.getElementById('clearSearchBtn').addEventListener('click', () => { document.getElementById('globalSearchInput').value = ''; handleSearch(''); });
  document.querySelectorAll('input[name="filterCat"]').forEach(r => r.addEventListener('change', (e) => { state.filters.category = e.target.value; renderCatalog(); }));
  document.querySelectorAll('input[name="filterSegment"]').forEach(r => r.addEventListener('change', (e) => { state.filters.segment = e.target.value; renderCatalog(); }));
  document.getElementById('maxPriceSlider').addEventListener('input', (e) => { state.filters.maxPrice = Number(e.target.value); syncFilterInputs(); renderCatalog(); });
  document.getElementById('filterBrandSelect').addEventListener('change', (e) => { state.filters.brand = e.target.value; renderCatalog(); });
  document.getElementById('sortSelect').addEventListener('change', (e) => { state.filters.sort = e.target.value; renderCatalog(); });
  document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
  document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);
  document.getElementById('toggleFilterMobileBtn').addEventListener('click', () => document.getElementById('filterSidebar').classList.toggle('hidden'));

  // Modals & Routine
  document.getElementById('closeProductModalBtn').addEventListener('click', () => document.getElementById('productModal').classList.add('hidden'));
  document.getElementById('generateRoutineBtn').addEventListener('click', () => { computeAndRenderRoutine(); showToast('Đã cập nhật bộ Routine phù hợp nhất!'); });
  document.getElementById('addFullRoutineBtn').addEventListener('click', () => {
    if (!state.routine.recommended.length) return;
    if (!requireLoginToBuy(() => {
      state.routine.recommended.forEach(item => addToCart(item.prod.id, item.variant.id, 1));
      document.getElementById('cartDrawer').classList.remove('hidden');
    })) return;
    state.routine.recommended.forEach(item => addToCart(item.prod.id, item.variant.id, 1));
    document.getElementById('cartDrawer').classList.remove('hidden');
  });

  // Cart & Checkout + Dynamic VietQR
  document.getElementById('cartBtn').addEventListener('click', () => document.getElementById('cartDrawer').classList.remove('hidden'));
  document.getElementById('closeCartBtn').addEventListener('click', () => document.getElementById('cartDrawer').classList.add('hidden'));
  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const found = state.vouchers.find(v => v.code.toUpperCase() === code && v.active);
    if (!found) { state.appliedCoupon = null; showToast('Mã giảm giá không tồn tại hoặc đã tắt.', 'error'); }
    else state.appliedCoupon = found.code.toUpperCase();
    updateCartUI();
  });

  document.getElementById('openCheckoutBtn').addEventListener('click', () => {
    if (!requireLoginToBuy(() => document.getElementById('openCheckoutBtn').click())) return;
    if (!getUserCart().length) { showToast('Giỏ hàng đang trống!', 'error'); return; }
    if (state.currentUser) {
      document.getElementById('ckName').value = state.currentUser.name;
      document.getElementById('ckPhone').value = state.currentUser.phone || '';
      if (state.currentUser.address) document.getElementById('ckAddress').value = state.currentUser.address;
    }
    document.getElementById('ckGiftWrap').checked = false;
    document.getElementById('ckGiftNote').value = '';
    document.getElementById('ckGiftNote').classList.add('hidden');
    state.pendingOrderRef = 'DH-' + Math.floor(100000 + Math.random() * 900000);
    const updateCheckoutTotal = () => {
      const { total } = calculateCartTotals();
      const finalAmt = total + (document.getElementById('ckGiftWrap').checked ? 30000 : 0);
      document.getElementById('ckFinalAmount').textContent = fmtPrice(finalAmt);
      document.getElementById('ckEarnPointsText').textContent = `+${Math.floor(finalAmt / 10000)} điểm thưởng khi đơn hoàn thành`;
      document.getElementById('qrAmountText').textContent = fmtPrice(finalAmt);
      document.getElementById('qrOrderRefText').textContent = state.pendingOrderRef;
      const qrFallback = generateQRSVG(state.pendingOrderRef + '-' + finalAmt);
      const qrImgUrl = `https://img.vietqr.io/image/VCB-0071001234567-compact2.png?amount=${finalAmt}&addInfo=${encodeURIComponent(state.pendingOrderRef)}&accountName=LECLAT%20BEAUTE`;
      const qrBox = document.getElementById('vietQrSvgBox');
      qrBox.innerHTML = `<img src="${qrImgUrl}" alt="Mã VietQR thanh toán ${escapeHtml(state.pendingOrderRef)}" loading="lazy" class="w-full h-full object-contain rounded-lg" />`;
      const qrImgEl = qrBox.querySelector('img');
      if (qrImgEl) qrImgEl.onerror = () => { qrBox.innerHTML = qrFallback; };
    };
    document.getElementById('ckGiftWrap').onchange = (ev) => {
      document.getElementById('ckGiftNote').classList.toggle('hidden', !ev.target.checked);
      updateCheckoutTotal();
    };
    updateCheckoutTotal();
    document.getElementById('checkoutModal').classList.remove('hidden');
  });
  document.getElementById('closeCheckoutBtn').addEventListener('click', () => document.getElementById('checkoutModal').classList.add('hidden'));
  document.querySelectorAll('input[name="paymentMethod"]').forEach(r => r.addEventListener('change', (e) => {
    document.getElementById('bankTransferBox').classList.toggle('hidden', e.target.value === 'COD');
  }));
  document.getElementById('copyQrRefBtn').addEventListener('click', () => copyTextFallback(state.pendingOrderRef));

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const ckName = document.getElementById('ckName').value.trim();
    const ckPhone = document.getElementById('ckPhone').value.trim();
    const ckAddr = document.getElementById('ckAddress').value.trim();
    if (ckName.length < 2) { showToast('Vui lòng nhập họ tên người nhận hợp lệ.', 'error'); return; }
    if (!isValidVNPhone(ckPhone)) { showToast('Số điện thoại nhận hàng không hợp lệ (chỉ nhập số, 9–11 chữ số).', 'error'); return; }
    if (ckAddr.length < 5) { showToast('Vui lòng nhập địa chỉ giao hàng chi tiết.', 'error'); return; }

    const validCart = getUserCart().filter(ci => {
      const p = state.products.find(x => x.id === ci.productId);
      return Boolean(p && p.variants.find(x => x.id === ci.variantId));
    });
    if (!validCart.length) {
      setUserCart([]);
      saveAppState();
      updateCartUI();
      showToast('Sản phẩm trong giỏ hiện không còn tồn tại trong kho.', 'error');
      return;
    }
    for (const ci of validCart) {
      const p = state.products.find(x => x.id === ci.productId);
      const v = p?.variants.find(x => x.id === ci.variantId);
      if (!v || ci.qty > v.stock) {
        showToast(`"${p ? p.name : 'Sản phẩm'}" (${v ? v.label : ''}) chỉ còn ${v ? v.stock : 0} sản phẩm trong kho!`, 'error');
        return;
      }
    }
    setUserCart(validCart);

    const { discount, memberDiscount, total } = calculateCartTotals();
    const payment = document.querySelector('input[name="paymentMethod"]:checked').value;
    const orderItems = [];
    validCart.forEach(ci => {
      const p = state.products.find(x => x.id === ci.productId);
      const v = p?.variants.find(x => x.id === ci.variantId);
      if (!p || !v) return;
      v.stock = Math.max(0, v.stock - ci.qty);
      orderItems.push({ productId: p.id, name: p.name, brand: p.brand, segment: p.segment, variantLabel: v.label, qty: ci.qty, price: getEffectivePrice(p, v).price });
    });
    const giftWrap = document.getElementById('ckGiftWrap').checked;
    const giftNote = document.getElementById('ckGiftNote').value.trim();
    const finalTotal = total + (giftWrap ? 30000 : 0);
    const newOrder = {
      id: state.pendingOrderRef || ('DH-' + Math.floor(100000 + Math.random() * 900000)),
      customer: ckName,
      customerEmail: state.currentUser ? state.currentUser.email : 'guest@leclat.vn',
      phone: ckPhone,
      address: ckAddr + (document.getElementById('ckCity').value.trim() ? ', ' + document.getElementById('ckCity').value.trim() : ''),
      date: nowFormatted().split(' ')[0], payment, status: 'Chờ xác nhận',
      giftWrap, giftNote,
      discount: discount + memberDiscount, total: finalTotal, items: orderItems
    };
    state.orders.unshift(newOrder);
    saveAppState();
    syncOrderToGoogleSheet(newOrder);
    setUserCart([]); state.appliedCoupon = null;
    document.getElementById('couponInput').value = '';
    updateCartUI(); renderCatalog();
    document.getElementById('checkoutModal').classList.add('hidden');
    document.getElementById('cartDrawer').classList.add('hidden');
    showToast(`Đặt hàng thành công (${newOrder.id})! Điểm thưởng sẽ được cộng khi đơn hoàn thành.`);
  });

  // Account & Invoice Modals
  document.getElementById('closeAccountModalBtn').addEventListener('click', () => document.getElementById('accountModal').classList.add('hidden'));
  document.getElementById('modalGoAdminBtn').addEventListener('click', () => { document.getElementById('accountModal').classList.add('hidden'); switchView('admin'); });
  document.getElementById('closeInvoiceModalBtn').addEventListener('click', () => document.getElementById('invoiceModal').classList.add('hidden'));
  document.getElementById('printInvoiceBtn').addEventListener('click', () => window.print());

  // Admin Tabs, CSV Exports & Modals
  document.querySelectorAll('.admin-tab-btn').forEach(btn => btn.addEventListener('click', () => switchAdminTab(btn.dataset.adminTab)));
  document.getElementById('filterNearExpiryOnly').addEventListener('change', (e) => { state.filterNearExpiryOnly = e.target.checked; renderAdminView(); });

  document.getElementById('exportOrdersCsvBtn').addEventListener('click', () => {
    const rows = [['Ma don', 'Ngay', 'Khach hang', 'SDT', 'Dia chi', 'Thanh toan', 'Trang thai', 'Tong tien']];
    state.orders.forEach(o => rows.push([o.id, o.date, o.customer, o.phone, o.address, o.payment, o.status, o.total]));
    downloadCSV('leclat-don-hang.csv', rows);
    showToast('Đã xuất file danh sách đơn hàng (.csv).');
  });
  document.getElementById('exportProductsCsvBtn').addEventListener('click', () => {
    const rows = [['Ma SP', 'Ten san pham', 'Thuong hieu', 'Phan khuc', 'Danh muc', 'Gia ban', 'Tong ton kho']];
    state.products.forEach(p => rows.push([p.id, p.name, p.brand, p.segment, p.category, p.variants[0].price, p.variants.reduce((s, v) => s + v.stock, 0)]));
    downloadCSV('leclat-ton-kho.csv', rows);
    showToast('Đã xuất file tồn kho sản phẩm (.csv).');
  });

  document.getElementById('openAddProductModalBtn').addEventListener('click', () => openAdminProductModal(null));
  document.getElementById('closeAdminProductModalBtn').addEventListener('click', () => document.getElementById('adminProductModal').classList.add('hidden'));
  document.getElementById('adminProductForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const id = document.getElementById('apId').value;
    const name = document.getElementById('apName').value.trim();
    const brand = document.getElementById('apBrand').value.trim();
    const segment = document.getElementById('apSegment').value;
    const category = document.getElementById('apCategory').value;
    const origin = document.getElementById('apOrigin').value;
    const price = Number(document.getElementById('apPrice').value);
    const originalPrice = Number(document.getElementById('apOriginalPrice').value);
    const vLabel = document.getElementById('apVariantLabel').value.trim();
    const stock = Number(document.getElementById('apStock').value);
    const ingredients = document.getElementById('apIngredients').value.trim();
    if (!name || !brand) { showToast('Vui lòng nhập đầy đủ tên sản phẩm và thương hiệu.', 'error'); return; }
    if (!Number.isFinite(price) || price <= 0) { showToast('Giá bán phải lớn hơn 0đ.', 'error'); return; }
    if (!Number.isFinite(originalPrice) || originalPrice < price) { showToast('Giá gốc phải lớn hơn hoặc bằng giá bán.', 'error'); return; }
    if (!Number.isFinite(stock) || stock < 0) { showToast('Tồn kho không được âm.', 'error'); return; }

    const urlVal = document.getElementById('apImageUrl').value.trim();
    const finalImg = urlVal || state.tempUploadedImage || '';
    if (id) {
      const p = state.products.find(x => x.id === id);
      if (p) {
        p.name = name; p.brand = brand; p.segment = segment; p.category = category; p.origin = origin; p.ingredients = ingredients;
        if (finalImg) p.imageUrl = finalImg;
        const vIdx = Number(document.getElementById('apVariantSelect')?.value || 0);
        const targetVar = p.variants[vIdx] || p.variants[0];
        const oldPrice = targetVar.price;
        targetVar.label = vLabel; targetVar.price = price; targetVar.originalPrice = originalPrice; targetVar.stock = stock;
        if (price < oldPrice) {
          pushWishlistSaleNotification(p, `Giảm giá mới từ ${fmtPrice(oldPrice)} xuống còn ${fmtPrice(price)}!`);
        } else {
          showToast('Đã cập nhật sản phẩm.');
        }
      }
    } else {
      state.products.unshift({
        id: 'p' + Date.now(), name, brand, segment, category, estDays: 60, imageUrl: finalImg,
        routineStep: category === 'Chống nắng' ? 'Chống nắng' : (category === 'Trang điểm' ? 'Trang điểm' : 'Tinh chất/Serum'),
        origin, skinTypes: ['Da hỗn hợp', 'Da dầu'], actives: ['Niacinamide'], concerns: ['cấp ẩm'],
        rating: 5.0, reviewCount: 1, shape: category === 'Trang điểm' ? 'lipstick' : 'bottle', bottleColor: '#C59B49',
        benefits: 'Sản phẩm chính hãng mới nhập kho.', ingredients,
        variants: [{ id: 'v' + Date.now(), label: vLabel, price, originalPrice, stock }],
        reviews: [{ user: 'Quản trị viên', date: nowFormatted().split(' ')[0], rating: 5, comment: 'Sản phẩm mới ra mắt.' }]
      });
      showToast('Đã thêm sản phẩm mới.');
    }
    saveAppState();
    document.getElementById('adminProductModal').classList.add('hidden');
    populateFilterOptions(); renderCatalog(); renderAdminView();
  });

  const syncBatchVariants = () => {
    const pid = document.getElementById('abProductSelect').value;
    const p = state.products.find(x => x.id === pid);
    const vSel = document.getElementById('abVariantSelect');
    if (p && vSel) {
      vSel.innerHTML = p.variants.map((v, idx) => `<option value="${idx}">${escapeHtml(v.label)} (Kho hiện tại: ${v.stock})</option>`).join('');
    }
  };
  document.getElementById('abProductSelect').addEventListener('change', syncBatchVariants);
  document.getElementById('openAddBatchModalBtn').addEventListener('click', () => {
    if (!isAdmin()) return;
    document.getElementById('abProductSelect').innerHTML = state.products.map(p => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join('');
    syncBatchVariants();
    document.getElementById('adminBatchModal').classList.remove('hidden');
  });
  document.getElementById('closeAdminBatchModalBtn').addEventListener('click', () => document.getElementById('adminBatchModal').classList.add('hidden'));
  document.getElementById('adminBatchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const code = document.getElementById('abCode').value.trim();
    const pid = document.getElementById('abProductSelect').value;
    const vIdx = Number(document.getElementById('abVariantSelect').value || 0);
    const qty = Number(document.getElementById('abQty').value);
    const mfg = document.getElementById('abMfg').value;
    const exp = document.getElementById('abExp').value;
    if (!code) { showToast('Vui lòng nhập mã lô hàng.', 'error'); return; }
    if (!Number.isFinite(qty) || qty <= 0) { showToast('Số lượng nhập phải lớn hơn 0.', 'error'); return; }
    if (mfg && exp && exp <= mfg) { showToast('Hạn sử dụng phải sau ngày sản xuất.', 'error'); return; }
    const p = state.products.find(x => x.id === pid);
    const targetVar = p ? (p.variants[vIdx] || p.variants[0]) : null;
    if (targetVar) targetVar.stock += qty;
    state.batches.unshift({
      id: 'b' + Date.now(), code,
      productId: pid, variantLabel: targetVar ? targetVar.label : '50ml',
      qty, mfg, exp, flashSale: false
    });
    document.getElementById('adminBatchModal').classList.add('hidden');
    e.target.reset();
    saveAppState();
    renderCatalog();
    showToast(`Đã nhập lô ${code} (+${qty} sp vào tồn kho).`);
    renderAdminView();
  });


  // Lookup Modal (Order Tracking & Batch Code Checker)
  document.getElementById('navLookupBtn').addEventListener('click', () => { setLookupTab('order'); document.getElementById('lookupModal').classList.remove('hidden'); });
  document.getElementById('mobileLookupBtn').addEventListener('click', () => { document.getElementById('mobileMenuPanel').classList.add('hidden'); setLookupTab('order'); document.getElementById('lookupModal').classList.remove('hidden'); });
  document.getElementById('closeLookupModalBtn').addEventListener('click', () => document.getElementById('lookupModal').classList.add('hidden'));
  document.getElementById('lookupTabOrderBtn').addEventListener('click', () => setLookupTab('order'));
  document.getElementById('lookupTabBatchBtn').addEventListener('click', () => setLookupTab('batch'));
  document.getElementById('trackOrderForm').addEventListener('submit', (e) => { e.preventDefault(); runOrderLookup(document.getElementById('trackOrderInput').value); });
  document.getElementById('checkBatchForm').addEventListener('submit', (e) => { e.preventDefault(); runBatchLookup(document.getElementById('checkBatchInput').value); });
  document.querySelectorAll('.sample-order-btn').forEach(b => b.addEventListener('click', () => { document.getElementById('trackOrderInput').value = b.dataset.sampleOrder; runOrderLookup(b.dataset.sampleOrder); }));
  document.querySelectorAll('.sample-batch-btn').forEach(b => b.addEventListener('click', () => { document.getElementById('checkBatchInput').value = b.dataset.sampleBatch; runBatchLookup(b.dataset.sampleBatch); }));

  // Admin: Add Voucher Form & Reset Demo Data & Image Upload Reader
  document.getElementById('addVoucherForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const code = document.getElementById('avCode').value.trim().toUpperCase();
    const vType = document.getElementById('avType').value;
    const vVal = Number(document.getElementById('avValue').value);
    const vMin = Number(document.getElementById('avMin').value);
    if (!code || code.length < 3) { showToast('Mã voucher phải có ít nhất 3 ký tự.', 'error'); return; }
    if (!Number.isFinite(vVal) || vVal <= 0) { showToast('Giá trị giảm phải lớn hơn 0.', 'error'); return; }
    if (vType === 'percent' && vVal > 100) { showToast('Mức giảm theo phần trăm không được vượt quá 100%.', 'error'); return; }
    if (!Number.isFinite(vMin) || vMin < 0) { showToast('Đơn tối thiểu không được âm.', 'error'); return; }
    if (state.vouchers.some(v => v.code.toUpperCase() === code)) { showToast('Mã voucher này đã tồn tại.', 'error'); return; }
    state.vouchers.unshift({
      code, type: vType, value: vVal, minOrder: vMin,
      segment: document.getElementById('avSegment').value, active: true
    });
    saveAppState();
    e.target.reset();
    renderAdminView();
    showToast(`Đã tạo mã giảm giá ${code}.`);
  });

  document.getElementById('resetDemoDataBtn').addEventListener('click', resetDemoData);

  document.getElementById('apImageFile').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.tempUploadedImage = reader.result;
      showToast('Đã tải ảnh sản phẩm lên bộ nhớ tạm.');
    };
    reader.readAsDataURL(file);
  });


  // Admin: Users DB Export & Google Sheets Webhook Sync
  document.getElementById('exportUsersCsvBtn').addEventListener('click', () => {
    const rows = [['ID', 'Ho ten', 'Email', 'SDT', 'Quyen', 'Nguon', 'So SP yeu thich', 'Dang nhap gan nhat']];
    state.users.forEach(u => rows.push([u.id, u.name, u.email, u.phone || '', u.role, u.provider || 'Email', getUserWishlist(u.email.toLowerCase()).length, u.lastLogin || '']));
    downloadCSV('leclat-tai-khoan-users.csv', rows);
    showToast('Đã xuất danh sách tài khoản (.csv) để nhập vào Google Sheets.');
  });

  document.getElementById('saveSheetWebhookBtn').addEventListener('click', () => {
    const val = document.getElementById('sheetWebhookInput').value.trim();
    if (val && !val.startsWith('https://')) { showToast('URL Webhook phải bắt đầu bằng https://', 'error'); return; }
    state.sheetWebhookUrl = val;
    saveAppState();
    renderAdminView();
    showToast(val ? 'Đã lưu URL Google Sheets! Mọi lượt đăng nhập mới sẽ tự động đồng bộ.' : 'Đã xóa cấu hình Google Sheets.');
  });

  document.getElementById('syncAllUsersSheetBtn').addEventListener('click', () => {
    const url = (state.sheetWebhookUrl || '').trim();
    if (!url) { showToast('Vui lòng dán và lưu URL Google Apps Script Web App trước.', 'error'); return; }
    const usersPayload = state.users.map(u => ({
      action: 'SYNC_ALL', timestamp: nowFormatted(), id: u.id, name: u.name, email: u.email,
      phone: u.phone || '', role: u.role, provider: u.provider || 'Email',
      wishlistCount: getUserWishlist(u.email.toLowerCase()).length
    }));
    try {
      fetch(url, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ secret: SHEET_SECRET, users: usersPayload })
      }).then(() => showToast(`Đã gửi đồng bộ ${usersPayload.length} tài khoản lên Google Sheets!`)).catch(() => showToast('Không thể kết nối Webhook từ bản xem trước.', 'error'));
    } catch (e) { showToast('Lỗi đồng bộ Google Sheets.', 'error'); }
  });

  document.getElementById('copyAppsScriptBtn').addEventListener('click', () => {
    const snippet = `function doPost(e){var s=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Users')||SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();if(s.getLastRow()===0)s.appendRow(['Thoi gian','Hanh dong','ID','Ho ten','Email','SDT','Quyen','Nguon','SP Yeu thich']);var p=JSON.parse(e.postData.contents);var rows=Array.isArray(p.users)?p.users:[p];rows.forEach(function(u){s.appendRow([u.timestamp||new Date(),u.action||'LOGIN',u.id||'',u.name||'',u.email||'',u.phone||'',u.role||'customer',u.provider||'Email',u.wishlistCount||0]);});return ContentService.createTextOutput(JSON.stringify({status:'ok'})).setMimeType(ContentService.MimeType.JSON);}`;
    copyTextFallback(snippet);
  });


  // Recently Viewed Clear + Chatbot Widget
  document.getElementById('clearRecentBtn').addEventListener('click', () => { state.recentlyViewed = []; saveAppState(); renderRecentlyViewed(); });
  document.getElementById('chatbotToggleBtn').addEventListener('click', () => document.getElementById('chatbotPanel').classList.toggle('hidden'));
  document.getElementById('closeChatbotBtn').addEventListener('click', () => document.getElementById('chatbotPanel').classList.add('hidden'));
  document.querySelectorAll('.chat-chip').forEach(btn => btn.addEventListener('click', () => handleChatbotQuery(btn.dataset.chatQ)));
  document.getElementById('chatbotForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('chatbotInput');
    if (!inp.value.trim()) return;
    handleChatbotQuery(inp.value);
    inp.value = '';
  });


  // Admin: Flash Sale Add / Edit Form
  const resetFsForm = () => {
    document.getElementById('fsEditId').value = '';
    document.getElementById('fsDiscountPct').value = 40;
    document.getElementById('fsLabel').value = 'Xả lô cận date';
    document.getElementById('fsEndDate').value = '2026-12-20';
    document.getElementById('fsSubmitBtn').textContent = '+ Thêm vào Flash Sale';
    document.getElementById('fsCancelEditBtn').classList.add('hidden');
  };
  document.getElementById('fsCancelEditBtn').addEventListener('click', resetFsForm);
  document.getElementById('flashSaleForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const editId = document.getElementById('fsEditId').value;
    const productId = document.getElementById('fsProductSelect').value;
    const discountPct = Math.max(5, Math.min(80, Number(document.getElementById('fsDiscountPct').value) || 30));
    const label = document.getElementById('fsLabel').value.trim() || 'Flash Sale';
    const endDate = document.getElementById('fsEndDate').value;
    const prod = state.products.find(x => x.id === productId);

    if (editId) {
      const item = state.flashSales.find(x => x.id === editId);
      if (item) {
        item.productId = productId; item.discountPct = discountPct; item.label = label; item.endDate = endDate; item.active = true;
      }
      showToast('Đã cập nhật sản phẩm Flash Sale.');
    } else {
      const dup = state.flashSales.find(x => x.productId === productId);
      if (dup) {
        dup.discountPct = discountPct; dup.label = label; dup.endDate = endDate; dup.active = true;
        showToast('Sản phẩm đã có trong Flash Sale — đã cập nhật mức giảm mới.');
      } else {
        state.flashSales.unshift({ id: 'fs-' + Date.now(), productId, discountPct, label, endDate, active: true });
        showToast('Đã thêm sản phẩm vào Flash Sale trang chủ!');
      }
    }
    if (prod) {
      const eff = getEffectivePrice(prod, prod.variants[0]);
      pushWishlistSaleNotification(prod, `${label} (-${discountPct}%) — giá ưu đãi chỉ còn ${fmtPrice(eff.price)}!`);
    }
    resetFsForm();
    saveAppState();
    renderAdminView();
    renderFlashSaleSection();
    renderCatalog();
    updateCartUI();
  });



  // Account Modal Tabs & Personal Profile Update Form
  document.getElementById('accTabOrdersBtn').addEventListener('click', () => setAccountTab('orders'));
  document.getElementById('accTabProfileBtn').addEventListener('click', () => setAccountTab('profile'));
  document.getElementById('profileUpdateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.currentUser) return;
    const u = state.users.find(x => x.email.toLowerCase() === state.currentUser.email.toLowerCase());
    const newName = document.getElementById('profName').value.trim();
    const newPhone = document.getElementById('profPhone').value.trim();
    const newAddr = document.getElementById('profAddress').value.trim();
    const newPass = document.getElementById('profNewPassword').value;
    if (newPhone && !isValidVNPhone(newPhone)) { showToast('Số điện thoại không hợp lệ.', 'error'); return; }
    if (newPass && newPass.length < 6) { showToast('Mật khẩu mới phải từ 6 ký tự trở lên.', 'error'); return; }
    if (u) {
      u.name = newName || u.name;
      u.phone = newPhone;
      u.address = newAddr;
      if (newPass && newPass.length >= 6) u.password = hashPassword(newPass);
      syncUserToGoogleSheet(u, 'UPDATE_PROFILE');
    }
    state.currentUser.name = newName || state.currentUser.name;
    state.currentUser.phone = newPhone;
    state.currentUser.address = newAddr;
    document.getElementById('profNewPassword').value = '';
    saveAppState();
    saveSession();
    updateAuthUI();
    renderAccountModal();
    showToast('Đã cập nhật thông tin tài khoản cá nhân!');
  });

  // Chatbot Gemini AI Config
  const updateAiBadge = () => {
    const b = document.getElementById('aiModeBadge');
    const inp = document.getElementById('geminiApiKeyInput');
    if (inp && state.geminiApiKey && !inp.value) inp.value = state.geminiApiKey;
    if (b) b.textContent = state.geminiApiKey ? 'Gemini AI' : 'Smart';
  };
  updateAiBadge();
  document.getElementById('toggleAiConfigBtn').addEventListener('click', () => document.getElementById('aiConfigBar').classList.toggle('hidden'));
  document.getElementById('saveGeminiKeyBtn').addEventListener('click', () => {
    state.geminiApiKey = document.getElementById('geminiApiKeyInput').value.trim();
    saveAppState();
    updateAiBadge();
    document.getElementById('aiConfigBar').classList.add('hidden');
    showToast(state.geminiApiKey ? 'Đã bật chế độ Gemini AI cho Trợ lý tư vấn!' : 'Đã chuyển về chế độ tư vấn thông minh tích hợp.');
  });


  // Global Escape key handler to close any open modal or drawer
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    [
      'authModal', 'productModal', 'cartDrawer', 'checkoutModal',
      'accountModal', 'wishlistModal', 'compareModal', 'lookupModal',
      'notifModal', 'invoiceModal', 'adminProductModal', 'adminBatchModal', 'chatbotPanel'
    ].forEach(id => {
      const el = document.getElementById(id);
      if (el && !el.classList.contains('hidden')) el.classList.add('hidden');
    });
  });

  if (window.lucide) window.lucide.createIcons();
});

export const menu = [
  { tag: "Thứ 2", name: "Cá hồi & khoai lang",
    L: "Müsli Seitenbacher + Skyr + sữa + blueberry + óc chó + hạt lanh", Lp: 34, Lk: 560,
    D: "Cá hồi áp chảo + khoai lang nướng + bông cải xanh + dầu ô liu", Dp: 42, Dk: 620,
    S: "2 trứng luộc + táo", Sp: 14, Sk: 230 },
  { tag: "Thứ 3", name: "Đậu hũ sốt cà",
    L: "Müsli + sữa chua không đường + cranberry + hạnh nhân + chia", Lp: 30, Lk: 540,
    D: "Spaghetti nguyên cám + đậu hũ sốt cà chua + rau bina + tỏi", Dp: 32, Dk: 640,
    S: "Quark + blackberry", Sp: 20, Sk: 180 },
  { tag: "Thứ 4", name: "Cá thu & gạo lứt",
    L: "Müsli + Skyr + blackberry + hạt bí", Lp: 33, Lk: 550,
    D: "Cá thu hộp + cơm gạo lứt + salad rau củ + chanh + dầu ô liu", Dp: 36, Dk: 600,
    S: "Edamame hấp", Sp: 17, Sk: 190 },
  { tag: "Thứ 5", name: "Trứng & khoai tây",
    L: "Müsli + sữa + berry mix + óc chó", Lp: 29, Lk: 540,
    D: "Trứng ốp (3 quả) + khoai tây + măng tây + đậu Hà Lan", Dp: 30, Dk: 560,
    S: "Skyr + gừng nghệ + mật ong ít", Sp: 18, Sk: 170 },
  { tag: "Thứ 6", name: "Cá mòi & spaghetti",
    L: "Müsli + quark + blueberry + hạt lanh", Lp: 32, Lk: 540,
    D: "Cá mòi hộp + spaghetti nguyên cám + cà chua + rau arugula", Dp: 34, Dk: 610,
    S: "2 trứng + cà rốt", Sp: 14, Sk: 200 },
  { tag: "Thứ 7", name: "Đậu hũ xào gừng tỏi",
    L: "Müsli + Skyr + cranberry + hạnh nhân", Lp: 33, Lk: 550,
    D: "Đậu hũ + cơm + cà tím & ớt chuông xào gừng tỏi", Dp: 30, Dk: 620,
    S: "Kefir + berry", Sp: 12, Sk: 160 },
  { tag: "Chủ nhật", name: "Cá trích & khoai lang",
    L: "Müsli + sữa chua + blackberry + óc chó", Lp: 30, Lk: 540,
    D: "Cá trích/cá hồi + khoai lang + salad trộn dầu ô liu", Dp: 38, Dk: 600,
    S: "Quark + táo + quế", Sp: 20, Sk: 190 },
];

export const workout = [
  { tag: "Thứ 2", name: "ĐẨY — Ngực · Vai · Tay sau", ex: [
    ["Đẩy ngực nằm (DB bench press)", "4 × 8–12"],
    ["Đẩy ngực dốc (Incline press)", "3 × 10"],
    ["Đẩy vai qua đầu (Overhead press)", "3 × 10"],
    ["Nâng tạ ngang vai (Lateral raise)", "3 × 15"],
    ["Duỗi tay sau qua đầu", "3 × 12"]] },
  { tag: "Thứ 3", name: "KÉO — Lưng · Tay trước", ex: [
    ["Chèo 1 tay (One-arm row)", "4 × 10 / tay"],
    ["Chèo gập người (Bent-over row)", "3 × 10"],
    ["Gập hông tạ (Romanian deadlift)", "3 × 12"],
    ["Cuốn tay búa (Hammer curl)", "3 × 12"],
    ["Vai sau (Rear delt fly)", "3 × 15"]] },
  { tag: "Thứ 4", name: "CHÂN — Đùi · Mông", ex: [
    ["Squat ôm tạ (Goblet squat)", "4 × 12"],
    ["Bước tấn (Lunge)", "3 × 10 / chân"],
    ["Romanian deadlift", "3 × 12"],
    ["Bulgarian split squat", "3 × 10 / chân"],
    ["Nhón bắp chân (Calf raise)", "4 × 20"]] },
  { tag: "Thứ 5", name: "THÂN TRÊN — Tổng hợp", ex: [
    ["Đẩy ngực sàn (Floor press)", "3 × 12"],
    ["Renegade row", "3 × 8 / tay"],
    ["Đẩy vai Arnold", "3 × 10"],
    ["Kéo tạ qua đầu (Pullover)", "3 × 12"],
    ["Superset: cuốn tay + đá tay sau", "3 × 12"]] },
  { tag: "Thứ 6", name: "THÂN DƯỚI + CORE", ex: [
    ["Squat", "4 × 12"],
    ["Đẩy mông (Hip thrust)", "3 × 15"],
    ["Bước tấn lùi (Reverse lunge)", "3 × 10 / chân"],
    ["Plank", "3 × 45 giây"],
    ["Nâng chân (Leg raise)", "3 × 15"],
    ["Vặn bụng (Russian twist)", "3 × 20"]] },
  { tag: "Thứ 7", name: "TOÀN THÂN — Đốt mỡ", ex: [
    ["Thruster (squat + đẩy vai)", "4 × 12"],
    ["DB swing", "4 × 15"],
    ["Renegade row", "3 × 10"],
    ["Clean & press", "3 × 8"],
    ["Finisher: burpee + leo núi", "3 vòng × 40 giây"]] },
  { tag: "Chủ nhật", name: "PHỤC HỒI CHỦ ĐỘNG", rest: true, ex: [
    ["Đi bộ nhẹ", "30–45 phút"],
    ["Giãn cơ toàn thân", "15 phút"],
    ["Yoga / mobility nhẹ", "tùy chọn"],
    ["Nghỉ ngơi & bù nước", "cả ngày"]] },
];

export const stretch = [
  ["Xoay & nghiêng cổ", "30s / bên"], ["Xoay vai", "30 giây"],
  ["Căng ngực ở khung cửa", "30s / bên"], ["Căng cơ gập hông", "40s / bên"],
  ["Căng gân kheo (hamstring)", "40s / bên"], ["Căng đùi trước (quad)", "30s / bên"],
  ["Vặn cột sống nằm", "30s / bên"], ["Tư thế em bé (child's pose)", "60 giây"],
  ["Căng bắp chân", "30s / bên"],
];

export const shopping = [
  { cat: "Cá", items: [
    ["fish-1", "Cá hồi phi lê (Lachsfilet) ~300g", 5.5, true],
    ["fish-2", "Cá thu hộp (Makrele) × 2", 3.0, true],
    ["fish-3", "Cá mòi hộp (Sardinen) × 2", 2.5, false],
    ["fish-4", "Cá trích hộp (Hering) × 1", 2.0, false]] },
  { cat: "Trứng & Sữa", items: [
    ["dairy-1", "Trứng Bio 10 quả", 2.8, false],
    ["dairy-2", "Skyr / Quark 500g × 2", 3.0, true],
    ["dairy-3", "Sữa chua không đường 500g", 1.0, false],
    ["dairy-4", "Sữa (hoặc sữa hạt) 1L", 1.2, false],
    ["dairy-5", "Kefir 500ml", 1.3, false]] },
  { cat: "Đạm chay", items: [
    ["veg-1", "Đậu hũ (Tofu natur) × 2", 3.0, true],
    ["veg-2", "Edamame đông lạnh 300g", 2.5, false]] },
  { cat: "Rau · Củ", items: [
    ["veg-3", "Bông cải xanh (Brokkoli)", 1.2, false],
    ["veg-4", "Rau bina (Spinat)", 1.5, false],
    ["veg-5", "Cà chua 500g", 1.5, false],
    ["veg-6", "Ớt chuông", 2.0, false],
    ["veg-7", "Khoai lang (Süßkartoffel)", 2.5, true],
    ["veg-8", "Khoai tây 1kg", 1.5, false],
    ["veg-9", "Cà rốt", 0.8, false],
    ["veg-10", "Măng tây / đậu Hà Lan", 2.0, false],
    ["veg-11", "Cà tím (Aubergine)", 1.2, false],
    ["veg-12", "Tỏi · gừng · hành", 2.0, false],
    ["veg-13", "Rau arugula / salad", 1.5, false]] },
  { cat: "Trái cây", items: [
    ["fruit-1", "Blueberry (Heidelbeeren)", 2.5, true],
    ["fruit-2", "Cranberry", 2.0, false],
    ["fruit-3", "Blackberry (Brombeeren)", 2.5, false],
    ["fruit-4", "Táo 1kg", 2.0, false],
    ["fruit-5", "Chanh", 1.0, false]] },
  { cat: "Ngũ cốc & Khô", items: [
    ["dry-1", "Müsli Seitenbacher", 3.5, false],
    ["dry-2", "Spaghetti nguyên cám", 1.5, false],
    ["dry-3", "Gạo lứt", 2.0, false],
    ["dry-4", "Óc chó / hạnh nhân", 4.0, true],
    ["dry-5", "Hạt lanh + chia", 3.0, false]] },
  { cat: "Dầu & Gia vị", items: [
    ["oil-1", "Dầu ô liu extra virgin", 4.0, false],
    ["oil-2", "Nghệ + tiêu đen", 2.0, false],
    ["oil-3", "Trà xanh / matcha", 3.0, false]] },
];

// Trả về thứ Hai của tuần chứa ngày `d` (định dạng YYYY-MM-DD), theo giờ địa phương.
export function getWeekStart(d = new Date()) {
  const date = new Date(d);
  const day = date.getDay(); // 0 = CN, 1 = T2 ...
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  return date.toISOString().slice(0, 10);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

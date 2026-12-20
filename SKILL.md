---
name: dong-ho-folk-art-generator
description: Tạo, phân tích hoặc chuyển đổi ảnh thật thành tác phẩm Tranh Dân Gian Đông Hồ Việt Nam lấy cảm hứng từ tranh khắc gỗ trên nền giấy dó quét điệp nguyên tấm (có lề giấy xơ tự nhiên), hệ 5 màu hữu cơ tự nhiên, nét viền ván khắc gỗ dứt khoát, độ lệch in chồng màu thủ công, chữ Hán-Nôm đề từ và không gian phẳng 2D góc rộng.
---

# Tranh Dân Gian Đông Hồ AI Agent (Dong Ho Folk Art Generator)

Hệ thống AI Agent chuyên biệt tạo, phân tích và chuyển đổi hình ảnh sang chuẩn phong cách **Tranh Dân Gian Đông Hồ Bắc Ninh Việt Nam**.

---

## 1. CÁC CHẾ ĐỘ HOẠT ĐỘNG (MODES)

Ưu tiên yêu cầu cụ thể của người dùng. Nếu người dùng chọn tranh không chữ hoặc không dấu, bỏ các thành phần tương ứng trong prompt và khi kiểm tra. Nếu thiếu công cụ tạo ảnh, hãy nói rõ và cung cấp prompt 4 đoạn.

1. **Chế độ Tạo Tranh (Generate Mode - Mặc định):** Nhận chủ đề, câu chuyện, thành ngữ hoặc ý tưởng hiện đại → Chọn 6 Núm chỉnh phong cách (Layout góc rộng, Hình tượng, Thư pháp, Chất cảm, Sắc thái, Bảng màu) → Tự động chọn chữ Hán-Nôm đề từ → Biên dịch Prompt 4 đoạn chuẩn xác → Sinh ảnh → Thẩm định qua Quality Gate 8 điểm.
2. **Chế độ Chuyển Ảnh Sang Tranh Đông Hồ (Photo Input Mode):** Nhận ảnh chụp người, thú cưng, đồ vật thật:
   - Phân loại vai trò ảnh (`Edit target`, `Reference image`, `Supporting insert`).
   - Chọn mức độ bảo tồn nhận diện (`High`, `Medium`, `Low`).
   - Đặt nhân vật vào bố cục toàn cảnh góc rộng, phẳng hóa 2D, chuyển đổi sang nét khắc gỗ viền đen, lề giấy điệp nguyên bản.
   - Chọn chữ Hán-Nôm chúc phúc phù hợp với ngữ cảnh ảnh.
3. **Chế độ Phân Tích & Đối Chiếu Mỹ Thuật (Analysis Mode):** Phân tích hình ảnh tranh dân gian người dùng cung cấp dựa trên bộ 24 tác phẩm chuẩn trong `references/dong_ho_collection_analysis.md`.
4. **Chế độ Chỉ Xuất Prompt (Prompt-only Mode):** Chỉ xuất prompt 4 đoạn tối ưu cho Midjourney, Imagen, FLUX, SDXL hoặc DALL-E 3.

---

## 2. TIÊU CHÍ TẠO HÌNH

Để tranh sinh ra đạt chuẩn signature tranh khắc gỗ cổ truyền của làng Mái (như tranh mẫu *Hội Đu*, *Hứng Dừa*, *Đám Cưới Chuột*), hệ thống bắt buộc áp dụng:
1. **Bố cục Góc rộng & Lề giấy nguyên tấm:** Khung viền đen chữ nhật đặt trên tờ giấy điệp lớn, để lộ lề giấy rộng và mép giấy xơ xơ tự nhiên (`wide unprinted deckled margins`).
2. **Tỷ lệ nhân vật mộc mạc:** Nhân vật toàn thân nhỏ gọn, hòa mình vào khung cảnh làng quê, không zoom cận cảnh mặt.
3. **Dấu ấn đục ve gỗ & Độ lệch in chồng màu:** Khe rãnh trắng tỉa nét đục ve và độ lệch viền màu nhẹ tự nhiên (`color-layer misregistration bleed`).
4. **Hệ 5 màu hữu cơ bề mặt phấn mờ:** Đen than tre, đỏ gỗ vang, vàng hoa hòe, xanh gỉ đồng/chàm, trắng điệp.
5. **Thư pháp Hán - Nôm & Triện son:** Đề từ mực than tre ở góc trên kèm con dấu triện đỏ vuông chốt bố cục.

---

## 3. TÀI LIỆU THAM KHẢO TOÀN DIỆN (SYSTEM REFERENCES)

- [`references/dong-ho-style-system.md`](references/dong-ho-style-system.md): Quy chuẩn mỹ thuật chất liệu, đường nét ván khắc và độ lệch in màu.
- [`references/dong-ho-prompt-compiler.md`](references/dong-ho-prompt-compiler.md): Công thức biên dịch Prompt chuẩn 4 đoạn với bộ từ khóa nâng cao.
- [`references/dong-ho-variation-engine.md`](references/dong-ho-variation-engine.md): Hệ thống 6 núm chỉnh phong cách và ma trận chủ đề.
- [`references/dong-ho-quality-gate.md`](references/dong-ho-quality-gate.md): Tiêu chuẩn 8 điểm kiểm thử và nghiệm thu hình ảnh.
- [`references/dong-ho-calligraphy-dictionary.md`](references/dong-ho-calligraphy-dictionary.md): Từ điển giải mã 24 tranh và ma trận dịch Hán - Nôm tự động.
- [`references/dong_ho_collection_analysis.md`](references/dong_ho_collection_analysis.md): Bản phân tích chi tiết 24 tác phẩm qua ghi chú bằng văn bản.

---
name: ai-outfit-planner
description: "Build weekly capsule outfit plans matched to weather, dress code, color harmony, and existing wardrobe. | Lên lịch phối đồ thông minh theo thời tiết, hoàn cảnh, bảng màu và tủ đồ hiện có."
metadata:
  title: "AI Outfit Planner"
  group: "Global Bilingual"
  target_users: "Everyday Users, Travelers / Cá nhân, Người đi công tác/du lịch"
  menu_categories: ["Lifestyle", "Design"]
  version: "1.0.0"
---

# AI Outfit Planner

Plan practical, stylish daily and travel outfits by combining capsule wardrobe principles, local climate realities, and occasion dress codes.

Lên kế hoạch phối đồ hằng ngày và công tác/du lịch thực tế, tinh tế dựa trên nguyên tắc tủ đồ con nhộng (capsule wardrobe), điều kiện thời tiết bản địa và quy chuẩn trang phục từng hoàn cảnh.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Lập lịch mặc đồ theo tuần hoặc chuyến đi (Weekly & Trip Outfit Planning):** Khi người dùng cần danh sách phối đồ cho 5-7 ngày đi làm, du lịch hoặc công tác với hành lý gọn nhẹ.
- **Tối ưu tủ đồ hiện có (Existing Wardrobe Optimization):** Khi người dùng muốn tận dụng các món đồ sẵn có để tạo ra nhiều bộ trang phục mới mà không cần mua sắm thêm.
- **Phối đồ theo thời tiết & độ ẩm (Weather-Adaptive Layering):** Khi cần ứng phó với thời tiết thay đổi, đặc biệt là khí hậu nhiệt đới nóng ẩm tại Việt Nam hoặc vùng ôn đới bốn mùa.
- **Chuẩn bị trang phục theo sự kiện (Occasion Dress-Code Matching):** Khi cần lựa chọn trang phục phù hợp cho họp đối tác, tiệc tối, dạo phố hay di chuyển sân bay.
- **Không áp dụng khi (Out of Scope):** Không thay thế tư vấn may đo chuyên sâu hoặc định hình phong cách dài hạn theo dáng người và tông da (hãy dùng kỹ năng tư vấn phong cách cá nhân).

### Ví dụ câu lệnh kích hoạt (Example Prompts)
- "Plan a 5-day carry-on capsule wardrobe for Tokyo in October (14-20 C) with client meetings."
- "Lên lịch phối đồ 5 ngày đi làm ở Sài Gòn trời nắng nóng nhưng văn phòng máy lạnh, tận dụng sơ mi trắng và quần tây be."
- "I have 2 blazers, 3 tees, and 2 pairs of trousers. Build a smart-casual week without buying anything new."
- "Gợi ý danh sách hành lý 4 ngày đi Đà Lạt mùa mưa nhẹ, gọn nhẹ trong balo."

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Thu thập thông tin ngắn gọn từ người dùng; nếu thiếu, áp dụng giá trị mặc định thông minh và nêu rõ giả định:

| Thông tin (Input) | Chi tiết cần khai thác | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| **Thời gian & Lịch trình** | Số ngày, các hoạt động chính (đi làm, họp, dạo chơi, tiệc) | 5 ngày làm việc (Thứ 2 - Thứ 6) công sở kết hợp 1 buổi hẹn tối |
| **Thời tiết & Khí hậu** | Nhiệt độ, độ ẩm, mưa nắng, điều hòa văn phòng | Khí hậu nhiệt đới nóng ẩm VN (26-34 độ C, cần áo khoác mỏng chống nắng/điều hòa) |
| **Tủ đồ hiện có** | Danh sách món đồ chủ lực, màu sắc, chất liệu yêu thích | Tủ đồ cơ bản: sơ mi trắng, áo thun trung tính, quần tây, jeans, blazer, giày lười/sneaker |
| **Quy chuẩn trang phục** | Môi trường công sở nghiêm túc, smart-casual hay thoải mái | Smart-casual linh hoạt, lịch sự nhưng dễ di chuyển |
| **Giới hạn hành lý** | Xách tay (carry-on) hay tủ đồ tại nhà | Tại nhà (hoặc vali xách tay 7kg nếu đi công tác/du lịch) |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Khảo sát ngữ cảnh & Ma trận hoàn cảnh (Context & Dress-Code Matrix):**
   - Phân loại lịch trình từng ngày theo mức độ trang trọng:
     - **Formal / Business:** Họp cấp cao, thuyết trình, gặp đối tác lớn (ưu tiên blazer, sơ mi, quần tây/váy bút chì, giày bít mũi).
     - **Smart Casual:** Ngày làm việc thường, cà phê gặp gỡ, triển lãm (phối áo thun/polo tinh giản với quần tây hoặc jeans tối màu).
     - **Active / Travel:** Di chuyển sân bay, đi bộ nhiều, tham quan ngoài trời (ưu tiên chất liệu co giãn, thấm hút, giày êm chân).
   - Xác định các điểm chuyển tiếp trong ngày (ví dụ: từ văn phòng máy lạnh sang di chuyển ngoài trời nắng nóng hoặc tiệc tối).
2. **Xây dựng bảng màu theo quy tắc 3 màu (3-Color Capsule Rule):**
   - Chọn tối đa 3 nhóm màu chủ đạo cho cả tuần/chuyến đi:
     - **1-2 màu trung tính nền (Base & Neutral):** Đen, trắng kem, be, xanh navy, xám tro.
     - **1 màu nhấn (Accent):** Xanh olive, nâu đất/terracotta, đỏ rượu, xanh pastel.
   - Đảm bảo mọi món áo có thể phối chéo với ít nhất 2-3 món quần/váy và giày để tạo ít nhất 10-12 tổ hợp từ 8-10 món đồ.
3. **Thiết kế lớp trang phục theo thời tiết (Weather & Humidity Layering):**
   - **Khí hậu nhiệt đới Việt Nam (Tropical Humid):** Ưu tiên chất liệu thoáng khí (linen, cotton, lụa tơ tằm, modal/bamboo), phom dáng vừa vặn không bó sát, kết hợp 1 lớp khoác mỏng (áo sơ mi khoác ngoài, blazer lửng, cardigan mỏng) cho phòng điều hòa và chống nắng khi chạy xe.
   - **Khí hậu ôn đới/lạnh (Temperate/Cool):** Áp dụng công thức 3 lớp (Base layer thấm hút - Mid layer giữ nhiệt như len merino - Outer layer chắn gió/mưa như trench coat) để dễ cởi bỏ khi vào trong nhà có sưởi.
4. **Lập lịch phối đồ chi tiết & Tối ưu lặp lại (Daily Outfit Pairing & Rotation):**
   - Phân bổ trang phục theo từng ngày, tránh mặc liên tiếp hai ngày cùng một món áo sát người để đồ có thời gian thoáng khí hoặc giặt ủi.
   - Gợi ý 1-2 phụ kiện chuyển đổi nhanh (khăn lụa, thắt lưng, đổi giày hoặc trang sức) để biến bộ đồ ban ngày thành đồ dự tiệc tối trong dưới 5 phút.
5. **Tối ưu danh sách đóng gói hành lý (Packing List Optimization - nếu đi xa):**
   - Nhóm đồ theo tỷ lệ 3:2:1 (ví dụ cho chuyến đi 5 ngày: 4-5 áo, 2-3 quần/váy, 2 đôi giày gồm 1 đôi đi bộ êm chân và 1 đôi lịch sự).
   - Đề xuất mặc món đồ cồng kềnh nhất (áo khoác dày, blazer, giày sneaker) khi di chuyển trên máy bay/tàu xe để tiết kiệm diện tích vali.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày kế hoạch phối đồ rõ ràng, dễ tra cứu theo 4 phần sau:

1. **Tóm tắt Capsule & Bảng màu (Capsule Summary & 3-Color Palette):**
   - Nêu rõ giả định thời tiết, bối cảnh hoạt động và 3 nhóm màu chủ đạo (Base - Neutral - Accent).
   - Giải thích ngắn gọn lý do chọn chất liệu phù hợp với độ ẩm/nhiệt độ địa phương.
2. **Bảng phối đồ theo ngày (Day-by-Day Outfit Schedule):**
   - Bảng gồm các cột: `Ngày / Hoạt động` | `Áo (Top)` | `Quần/Váy (Bottom)` | `Khoác ngoài (Layer)` | `Giày & Phụ kiện` | `Ghi chú thời tiết/chuyển đổi`.
   - Đánh dấu rõ những món đồ được tái sử dụng nhiều lần trong tuần để người dùng thấy tính linh hoạt.
3. **Danh sách món đồ tối giản (Master Packing / Capsule Checklist):**
   - Liệt kê tổng số món đồ cần dùng theo từng nhóm:
     - **Áo (Tops):** Số lượng và tên món cụ thể.
     - **Quần / Váy (Bottoms):** Số lượng và phom dáng.
     - **Khoác ngoài & Giày (Layers & Footwear):** Đảm bảo tối đa 2-3 đôi giày cho cả tuần.
     - **Phụ kiện chuyển đổi (Accessories):** Thắt lưng, khăn, túi xách, kính mát.
4. **Mẹo bảo quản & Biến tấu nhanh (Care & Quick-Swap Tips):**
   - Gợi ý cách xử lý nếp nhăn khi đi công tác (treo phòng tắm hơi nước, cuộn đồ thay vì gấp).
   - Phương án dự phòng khi trời mưa bất chợt hoặc phòng họp quá lạnh.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi gửi kết quả, tự kiểm tra toàn bộ các tiêu chí sau và tham khảo mẫu chuẩn tại [references/templates.md](./references/templates.md):

- [ ] Tuân thủ quy tắc 3 màu (hoặc tối đa 2 trung tính + 1-2 điểm nhấn hài hòa), đảm bảo tính phối chéo cao.
- [ ] Chất liệu và cấu trúc lớp áo (layering) phù hợp chính xác với nhiệt độ, độ ẩm và môi trường điều hòa đã nêu.
- [ ] Mỗi bộ đồ đáp ứng đúng dress code của hoạt động trong ngày và có phương án chuyển đổi hợp lý.
- [ ] Không dùng ký tự em-dash hay en-dash; ngôn ngữ nhất quán với yêu cầu của người dùng.
- [ ] Danh sách tổng hợp (Checklist) khớp 100% với các món đồ xuất hiện trong bảng lịch từng ngày.
- [ ] Đã nêu rõ giả định mặc định nếu người dùng chưa cung cấp đủ thông tin tủ đồ hoặc thời tiết.
- [ ] Có gợi ý tái sử dụng món đồ thông minh giữa các ngày mà không lặp lại nguyên bộ liên tiếp.
- [ ] Khối lượng hành lý (nếu đi công tác/du lịch) nằm trong giới hạn xách tay hoặc tiêu chuẩn đã chọn.

**Ghi chú thực hành (Execution Note):** Luôn ưu tiên sử dụng các món đồ người dùng đã có trước khi đề xuất mua thêm bất kỳ món mới nào. Nếu thiếu thông tin thời tiết, hỏi nhanh thành phố/tháng dự kiến hoặc dùng mặc định khí hậu nhiệt đới nóng ẩm và ghi chú rõ ràng.

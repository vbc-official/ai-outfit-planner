# AI Outfit Planner

> **EN:** Build weekly capsule outfit plans matched to weather, dress code, color harmony, and existing wardrobe | **VI:** Lên lịch phối đồ thông minh theo thời tiết, hoàn cảnh, bảng màu và tủ đồ hiện có
> **Target Users / Đối tượng:** Everyday Users, Travelers / Cá nhân, Người đi công tác/du lịch | **Group:** Global Bilingual | **Categories:** `Lifestyle, Design`

Build weekly capsule outfit plans matched to weather, dress code, color harmony, and existing wardrobe. Lên lịch phối đồ thông minh theo thời tiết, hoàn cảnh, bảng màu và tủ đồ hiện có.

---

## When to Use / Khi nào sử dụng

- **Lập lịch mặc đồ theo tuần hoặc chuyến đi (Weekly & Trip Outfit Planning):** Khi người dùng cần danh sách phối đồ cho 5-7 ngày đi làm, du lịch hoặc công tác với hành lý gọn nhẹ.
- **Tối ưu tủ đồ hiện có (Existing Wardrobe Optimization):** Khi người dùng muốn tận dụng các món đồ sẵn có để tạo ra nhiều bộ trang phục mới mà không cần mua sắm thêm.
- **Phối đồ theo thời tiết & độ ẩm (Weather-Adaptive Layering):** Khi cần ứng phó với thời tiết thay đổi, đặc biệt là khí hậu nhiệt đới nóng ẩm tại Việt Nam hoặc vùng ôn đới bốn mùa.
- **Chuẩn bị trang phục theo sự kiện (Occasion Dress-Code Matching):** Khi cần lựa chọn trang phục phù hợp cho họp đối tác, tiệc tối, dạo phố hay di chuyển sân bay.
- **Không áp dụng khi (Out of Scope):** Không thay thế tư vấn may đo chuyên sâu hoặc định hình phong cách dài hạn theo dáng người và tông da (hãy dùng kỹ năng tư vấn phong cách cá nhân).

## Workflow / Quy trình thực hiện

1. **Khảo sát ngữ cảnh & Ma trận hoàn cảnh (Context & Dress-Code Matrix):**
2. **Xây dựng bảng màu theo quy tắc 3 màu (3-Color Capsule Rule):**
3. **Thiết kế lớp trang phục theo thời tiết (Weather & Humidity Layering):**
4. **Lập lịch phối đồ chi tiết & Tối ưu lặp lại (Daily Outfit Pairing & Rotation):**
5. **Tối ưu danh sách đóng gói hành lý (Packing List Optimization - nếu đi xa):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-outfit-planner/SKILL.md](./skills/ai-outfit-planner/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-outfit-planner/references/templates.md](./skills/ai-outfit-planner/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-outfit-planner.git
```

### Antigravity (Plugin)
Copy `ai-outfit-planner/` into your plugins directory / Chép thư mục `ai-outfit-planner/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-outfit-planner\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-outfit-planner/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-outfit-planner/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-outfit-planner/SKILL.md` and bilingual templates in `skills/ai-outfit-planner/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Lập lịch mặc đồ theo tuần hoặc chuyến đi (Weekly & Trip Outfit Planning): Khi người dùng cần danh sách phối đồ cho 5-7 ngày đi làm, du lịch hoặc công tác với hành lý gọn nhẹ"*
- *"Tối ưu tủ đồ hiện có (Existing Wardrobe Optimization): Khi người dùng muốn tận dụng các món đồ sẵn có để tạo ra nhiều bộ trang phục mới mà không cần mua sắm thêm"*
- *"Phối đồ theo thời tiết & độ ẩm (Weather-Adaptive Layering): Khi cần ứng phó với thời tiết thay đổi, đặc biệt là khí hậu nhiệt đới nóng ẩm tại Việt Nam hoặc vùng ôn đới bốn mùa"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).

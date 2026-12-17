#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-outfit-planner",
  "title": "AI Outfit Planner - Build weekly capsule outfit plans matched to weather, dress code, color harmony, and existing wardrobe | Lên lịch phối đồ thông minh theo thời tiết, hoàn cảnh, bảng màu và tủ đồ hiện có",
  "description": "Build weekly capsule outfit plans matched to weather, dress code, color harmony, and existing wardrobe. Lên lịch phối đồ thông minh theo thời tiết, hoàn cảnh, bảng màu và tủ đồ hiện có. Target: Everyday Users, Travelers / Cá nhân, Người đi công tác/du lịch.",
  "prompts": [
    "Lập lịch mặc đồ theo tuần hoặc chuyến đi (Weekly & Trip Outfit Planning): Khi người dùng cần danh sách phối đồ cho 5-7 ngày đi làm, du lịch hoặc công tác với hành lý gọn nhẹ",
    "Tối ưu tủ đồ hiện có (Existing Wardrobe Optimization): Khi người dùng muốn tận dụng các món đồ sẵn có để tạo ra nhiều bộ trang phục mới mà không cần mua sắm thêm",
    "Phối đồ theo thời tiết & độ ẩm (Weather-Adaptive Layering): Khi cần ứng phó với thời tiết thay đổi, đặc biệt là khí hậu nhiệt đới nóng ẩm tại Việt Nam hoặc vùng ôn đới bốn mùa"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };

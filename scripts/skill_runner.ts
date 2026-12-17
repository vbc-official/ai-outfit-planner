import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}

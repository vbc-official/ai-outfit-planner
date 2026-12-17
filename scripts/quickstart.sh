#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-outfit-planner"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Lập lịch mặc đồ theo tuần hoặc chuyến đi (Weekly & Trip Outfit Planning): Khi người dùng cần danh sách phối đồ cho 5-7 ngày đi làm, du lịch hoặc công tác với hành lý gọn nhẹ"
  printf '%s\n' "2. Tối ưu tủ đồ hiện có (Existing Wardrobe Optimization): Khi người dùng muốn tận dụng các món đồ sẵn có để tạo ra nhiều bộ trang phục mới mà không cần mua sắm thêm"
  printf '%s\n' "3. Phối đồ theo thời tiết & độ ẩm (Weather-Adaptive Layering): Khi cần ứng phó với thời tiết thay đổi, đặc biệt là khí hậu nhiệt đới nóng ẩm tại Việt Nam hoặc vùng ôn đới bốn mùa"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac

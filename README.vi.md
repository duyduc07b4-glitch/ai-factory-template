# Bộ khung "Nhà máy gọn gàng" cho AI agent

Bộ khung khởi đầu (TypeScript) triển khai đúng phương pháp trong bài nói
*"All Code Is Slop (Except Mine)"* — Lauren Tan, nhóm Grok Bot:
**đừng dạy AI bằng lời nhắc; hãy xây môi trường sao cho nó muốn sai cũng không sai được.**

## Triết lý trong 3 câu

1. Luật nào máy kiểm tra được → cài vào máy (lint, kiểu dữ liệu, ranh giới lớp, test).
   File hướng dẫn bằng lời (`AGENTS.md`) chỉ giữ phần máy không biết: bối cảnh nghiệp vụ.
2. Mỗi lần AI mắc lỗi → biến lỗi đó thành một luật kiểm tra mới. Xưởng tự gọn dần theo thời gian.
3. Người duyệt không đọc từng dòng code nữa — xem **bằng chứng**: test xanh, video/ảnh chạy thật.

## Cấu trúc

```
src/
  ui/        Nhận yêu cầu, gọi domain. CẤM chạm thẳng vào infra.
  domain/    Nghiệp vụ thuần + định nghĩa "cổng" (ports.ts).
             CẤM import ui/infra, CẤM đọc process.env, CẤM setTimeout.
  infra/     Cài đặt các cổng: DB, API ngoài, scheduler (nơi duy nhất được dùng setTimeout).
  main.ts    Điểm lắp ráp duy nhất nối 3 lớp lại.
```

Ranh giới trên không phải "quy ước miệng" — `dependency-cruiser` và ESLint
chặn ngay khi vi phạm, CI đỏ là không merge được.

## Bắt đầu

```bash
npm install
npm run check        # chạy đủ 4 cổng: lint -> typecheck -> depcruise -> test
npm run test:coverage  # kèm cổng độ phủ test của lớp domain (≥80%)
```

`npm run check` xanh = code tuân luật. Đỏ = đọc thông báo lỗi: mỗi luật đều
kèm câu hướng dẫn cách làm đúng (kể cả cho AI đọc).

## Các cổng đang có sẵn

| Cổng | Công cụ | Chặn cái gì |
|---|---|---|
| Nội quy code | ESLint (`eslint.config.js`) | Dùng API bị cấm (ví dụ `setTimeout` bừa), domain đọc `process.env`... |
| Kiểu dữ liệu | TypeScript `strict` (`tsconfig.json`) | Lỗi kiểu, null/undefined lọt qua |
| Ranh giới lớp | dependency-cruiser (`.dependency-cruiser.cjs`) | Import sai đường ui→infra, domain→infra, import vòng tròn |
| Hành vi | Vitest + ngưỡng phủ 80% ở domain | Logic nghiệp vụ sai, tính năng mới thiếu test |
| Trước khi commit | husky + lint-staged | Code chưa đạt luật đã lọt vào git |
| Khi mở PR | GitHub Actions (`.github/workflows/ci.yml`) + mẫu PR bắt bằng chứng | Merge khi chưa xanh / không có bằng chứng |

## Quy trình khi AI mắc lỗi mới (quan trọng nhất)

1. Sửa lỗi.
2. Đúc lỗi thành luật:
   - Import sai đường → thêm luật vào `.dependency-cruiser.cjs`.
   - Dùng sai API → thêm mục `no-restricted-syntax` / `no-restricted-imports`
     trong `eslint.config.js`, kèm câu `message` chỉ cách đúng.
   - Sai logic → thêm test vào `src/domain/*.test.ts`.
3. Chạy `npm run check` — luật mới phải bắt được lỗi cũ (tự thử bằng cách
   tạm khôi phục code lỗi, xem cổng có đỏ không, rồi sửa lại).

## Tùy biến cho dự án của bạn

- Đổi tên/ý nghĩa 3 lớp theo dự án, giữ nguyên nguyên tắc một chiều.
- Thêm luật cấm riêng: sao chép một khối `no-restricted-syntax` có sẵn và sửa selector.
- Dự án không dùng TypeScript vẫn áp dụng được: giữ dependency-cruiser + CI + mẫu PR bằng chứng.

## Đội AI mẫu trong Claude (3 thợ + quản đốc)

- Sổ tay chung + cách phối hợp: `CLAUDE.md`
- Thẻ từng thợ: `.claude/agents/ke-hoach.md` (chia việc), `.claude/agents/viet-code.md` (viết code), `.claude/agents/kiem-tra.md` (soi lỗi, không tự sửa)
- Cách dùng: mở thư mục này trong Claude Code, giao một việc lớn — quản đốc tự gọi đúng thợ theo thứ tự trong `CLAUDE.md`.

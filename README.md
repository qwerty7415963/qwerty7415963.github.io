# CV — Bùi Tấn Sang / Frontend Developer

Trang CV tĩnh một trang ("trading desk" style), song ngữ EN/VI, dark/light theme, in A4 được, deploy thẳng lên GitHub Pages.

## Cấu trúc

```
index.html          # toàn bộ nội dung + meta/SEO
css/style.css       # design tokens, theme, responsive, print
js/main.js          # i18n EN/VI, theme toggle, localStorage
assets/             # avatar, logo công ty, favicon
```

Không cần build, không dependency. Font lấy từ Google Fonts.

## Xem thử local

```powershell
python -m http.server 8123
# mở http://localhost:8123
```

## Deploy GitHub Pages

1. Tạo repo mới trên GitHub tên **`qwerty7415963.github.io`** (không có README).
2. Trong thư mục này:

```powershell
git init
git add .
git commit -m "CV site"
git branch -M main
git remote add origin https://github.com/qwerty7415963/qwerty7415963.github.io.git
git push -u origin main
```

3. Vào repo ▸ **Settings ▸ Pages** ▸ Source: `Deploy from a branch` ▸ Branch: `main` / `/ (root)` ▸ Save.
4. Sau ~1 phút: `https://qwerty7415963.github.io`

Nếu dùng repo tên khác (vd `cv`), URL thành `https://qwerty7415963.github.io/cv/` — nhớ sửa `og:url`, `og:image`, JSON-LD trong `index.html` cho đúng.

## Tùy chỉnh

- **Nội dung**: sửa text tiếng Anh trực tiếp trong `index.html`, bản tiếng Việt trong `js/main.js` (object `I18N.vi`). Key nào xuất hiện ở `data-i18n` trong HTML thì phải có ở cả 2 ngôn ngữ.
- **Ảnh đại diện**: thay `assets/avatar.jpg` (giữ tỉ lệ ~259×406 là đẹp nhất).
- **Màu sắc**: sửa CSS variables ở đầu `css/style.css` (block `[data-theme="dark"]` / `[data-theme="light"]`).
- **Tải PDF**: bấm "Download PDF" → hộp thoại in của trình duyệt → Save as PDF (khổ A4 đã tối ưu, 2 trang).

## Ghi chú

- Không hiển thị DOB/số điện thoại theo yêu cầu. Email + LinkedIn + GitHub công khai.
- URL `?theme=dark|light` và `?lang=en|vi` để chia sẻ link với theme/ngôn ngữ cụ thể.
- Tôn trọng `prefers-color-scheme` và `prefers-reduced-motion`.

(function () {
  "use strict";

  var I18N = {
    en: {
      skip: "Skip to content",
      role: "Frontend Developer",
      pdf: "Download PDF",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
      photoAlt: "Portrait of Bùi Tấn Sang",

      profile: "Profile",
      summary:
        "Frontend developer with 4+ years building web and mobile products in React Native, React and TypeScript. Shipped POS, store-management tools, consumer apps and real-time chat — and for the past two years has worked inside a crypto trading community, helping drive group volume past $200M a month. Currently building HyperScan AI, a crypto trading analytics tool.",
      glance: "At a glance",
      statYears: "Years experience",
      statApps: "Apps shipped",
      statVol: "Peak volume / month",
      skills: "Skills",
      skMobile: "Mobile",
      skWeb: "Web",
      skIntegration: "Integration",
      contact: "Contact",
      experience: "Experience",

      tick4: "4+ yrs experience",
      tick5: "8 apps shipped",
      tick6: "$200M+ peak monthly volume ▲",

      hsRole: "Personal project — crypto trading analytics",
      inDev: "IN DEVELOPMENT",
      hs1: "Scans trader wallets — positions, fills, ROI and win rate — plus multi-venue funding spreads across Hyperliquid, Binance, Extended and Variational.",
      hs2: "Live wallet updates over WebSocket, 1D/7D/30D/ALL history and Telegram alerts when spreads or wallets change.",
      hs3: "Read-only by design: no order placement, no custody of funds or keys.",

      tcvnRole: "Crypto trading community",
      tcvnDates: "SEP 2023 — PRESENT",
      kpiLabel: "Key achievement — Bybit volume",
      perMonth: "/month",
      kpiNote:
        "Worked with the team to drive group monthly trading volume past $200M.",
      tcvnR1: "Trader",
      tcvnR1a: "Built trading signals for the community.",
      tcvnR1b:
        "Wrote market trend updates on BTC and altcoins to support futures trading.",
      tcvnR2: "Customer support & community",
      tcvnR2a: "Supported users via chat, email, ticketing and Telegram.",
      tcvnR2b:
        "Guided users through product features, onboarding and troubleshooting.",
      tcvnR2c:
        "Handled urgent transaction, account-access and service issues (Web3/crypto).",
      tcvnR2d:
        "Collected feedback, proposed product improvements, wrote step-by-step guides and knowledge-base articles.",
      tcvnR3: "Content writer",
      tcvnR3a:
        "Published news, market trends, on-chain data and project analyses.",

      hdwRole: "React Native Developer",
      babyquipDesc:
        "Authentication flow; in-app notifications and chat (not real-time).",
      mullieDesc:
        "Product listing and product-detail screens; real-time chat over sockets.",
      templateDesc: "Send and download files and images in the chat feature.",

      imtRole: "Frontend Developer",
      vinamilkDesc:
        "UI and API integration for store-management workflows; bill printing and report screens.",
      roneDesc: "Location and route rendering on the map; QR scanning.",
      voviDesc:
        "Audio playback features; offline/online mode for video and audio; file downloads.",
      belleDesc: "UI and API integration; bug fixing across the app.",
      nodisDesc: "UI and API integration for CRUD features on smart glass."
    },

    vi: {
      skip: "Chuyển đến nội dung",
      role: "Lập trình viên Frontend",
      pdf: "Tải PDF",
      themeToLight: "Chuyển sang giao diện sáng",
      themeToDark: "Chuyển sang giao diện tối",
      photoAlt: "Ảnh chân dung Bùi Tấn Sang",

      profile: "Hồ sơ",
      summary:
        "Lập trình viên Frontend với hơn 4 năm phát triển web và mobile bằng React Native, React và TypeScript. Đã ship POS, công cụ quản lý cửa hàng, ứng dụng tiêu dùng và chat realtime; hơn 2 năm qua làm việc trong cộng đồng giao dịch crypto, góp phần đưa khối lượng giao dịch của nhóm vượt $200M/tháng. Hiện đang phát triển HyperScan AI, công cụ phân tích giao dịch crypto.",
      glance: "Số liệu",
      statYears: "Năm kinh nghiệm",
      statApps: "Ứng dụng đã ship",
      statVol: "KL đỉnh / tháng",
      skills: "Kỹ năng",
      skMobile: "Di động",
      skWeb: "Web",
      skIntegration: "Tích hợp",
      contact: "Liên hệ",
      experience: "Kinh nghiệm",

      tick4: "4+ năm kinh nghiệm",
      tick5: "8 ứng dụng đã ship",
      tick6: "$200M+ KL đỉnh mỗi tháng ▲",

      hsRole: "Dự án cá nhân — phân tích giao dịch crypto",
      inDev: "ĐANG PHÁT TRIỂN",
      hs1: "Quét ví trader — vị thế, lịch sử khớp lệnh, ROI và tỷ lệ thắng — kèm so sánh funding spread đa sàn: Hyperliquid, Binance, Extended, Variational.",
      hs2: "Cập nhật ví trực tiếp qua WebSocket, lịch sử 1D/7D/30D/ALL và cảnh báo Telegram khi spread hoặc ví thay đổi.",
      hs3: "Chỉ đọc dữ liệu: không đặt lệnh, không giữ tiền hay key.",

      tcvnRole: "Cộng đồng giao dịch crypto",
      tcvnDates: "SEP 2023 — HIỆN TẠI",
      kpiLabel: "Thành tựu chính — khối lượng Bybit",
      perMonth: "/tháng",
      kpiNote:
        "Cùng đội ngũ đưa khối lượng giao dịch hàng tháng của nhóm vượt $200M.",
      tcvnR1: "Giao dịch",
      tcvnR1a: "Xây dựng tín hiệu giao dịch cho cộng đồng.",
      tcvnR1b:
        "Viết cập nhật xu hướng thị trường BTC và altcoin phục vụ giao dịch futures.",
      tcvnR2: "Hỗ trợ khách hàng & cộng đồng",
      tcvnR2a: "Hỗ trợ người dùng qua chat, email, ticket và Telegram.",
      tcvnR2b:
        "Hướng dẫn người dùng về tính năng, onboarding và khắc phục sự cố.",
      tcvnR2c:
        "Xử lý sự cố khẩn cấp về giao dịch, truy cập tài khoản và lỗi dịch vụ (Web3/crypto).",
      tcvnR2d:
        "Thu thập phản hồi, đề xuất cải tiến sản phẩm; viết hướng dẫn từng bước và bài knowledge base.",
      tcvnR3: "Nội dung",
      tcvnR3a:
        "Đăng tin tức, xu hướng thị trường, dữ liệu on-chain và phân tích dự án.",

      hdwRole: "Lập trình viên React Native",
      babyquipDesc:
        "Luồng xác thực; thông báo trong ứng dụng và chat (không realtime).",
      mullieDesc:
        "Màn hình danh sách và chi tiết sản phẩm; chat realtime qua socket.",
      templateDesc: "Gửi và tải file, hình ảnh trong tính năng chat.",

      imtRole: "Lập trình viên Frontend",
      vinamilkDesc:
        "UI và tích hợp API cho nghiệp vụ quản lý cửa hàng; in hóa đơn và màn hình báo cáo.",
      roneDesc: "Hiển thị vị trí và lộ trình trên bản đồ; quét mã QR.",
      voviDesc:
        "Tính năng phát âm thanh; chế độ offline/online cho video và audio; tải file.",
      belleDesc: "UI và tích hợp API; sửa lỗi toàn ứng dụng.",
      nodisDesc: "UI và tích hợp API cho các tính năng CRUD trên smart glass."
    }
  };

  var THEME_KEY = "cv-theme";
  var LANG_KEY = "cv-lang";
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeBtn");
  var pdfBtn = document.getElementById("pdfBtn");
  var currentLang = "en";

  function dict() {
    return I18N[currentLang] || I18N.en;
  }

  function syncThemeButton() {
    var next = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    themeBtn.setAttribute(
      "aria-label",
      next === "dark" ? dict().themeToLight : dict().themeToDark
    );
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    syncThemeButton();
  }

  function applyLang(lang) {
    currentLang = lang === "vi" ? "vi" : "en";
    var d = dict();

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (d[key] != null) el.textContent = d[key];
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (d[key] != null) el.setAttribute("alt", d[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (d[key] != null) el.setAttribute("aria-label", d[key]);
    });

    root.lang = currentLang;
    document.querySelectorAll(".lang__btn").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (e) {}

    syncThemeButton();
  }

  try {
    var qLang = new URLSearchParams(window.location.search).get("lang");
    if (qLang === "vi" || qLang === "en") {
      currentLang = qLang;
    } else {
      currentLang = localStorage.getItem(LANG_KEY) === "vi" ? "vi" : "en";
    }
  } catch (e) {
    currentLang = "en";
  }

  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
  });

  pdfBtn.addEventListener("click", function () {
    window.print();
  });

  document.querySelectorAll(".lang__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  document.getElementById("year").textContent = String(new Date().getFullYear());

  applyLang(currentLang);
})();

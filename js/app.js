/* ==========================================================================
   Fresh Garden — Điều hướng hash URL, render danh mục, bài viết & chèn ảnh
   ========================================================================== */

(function () {
  const PAGE_KEYS = ["home", "rebrand", "space", "product", "story", "contact", "article"];
  const IMAGE_EXTS = [".jpg", ".png", ".jpeg", ".webp", ".JPG", ".PNG"];

  const navLinksEl = document.getElementById("main-nav");
  const navToggleBtn = document.getElementById("nav-toggle");
  const navButtons = document.querySelectorAll(".nav-btn[data-page]");
  const allPages = document.querySelectorAll(".page-view");

  let activeArticleSlug = ALL_ARTICLES[0] ? ALL_ARTICLES[0].slug : "";

  const IMAGE_FOLDERS = [
    "Bài 1 - Giới thiệu",
    "Bài 2 BCTT",
    "Bài 3 - Diện mạo mới",
    "Bài 4 -KHMT",
    "Bài 5- Những giá trị làm nên thương hiệu",
    "Bài 6- Bên ngoài",
    "Bài 7- Bên trong",
    "Bài 8- sản phẩm",
    "Bài 9- Ý nghĩa không gian mới",
    "Bài 10- Lắng nghe",
    "Bài 11- Hứa hẹn"
  ];

  /* ---------- Smart Image Loader (tìm ảnh trong các thư mục con, images/ và gốc) ---------- */
  function getFolderForImage(name) {
    if (name.startsWith("1.")) return "Bài 1 - Giới thiệu";
    if (name.startsWith("2.")) return "Bài 2 BCTT";
    if (name.startsWith("3.")) return "Bài 3 - Diện mạo mới";
    if (name.startsWith("4.")) return "Bài 4 -KHMT";
    if (name.startsWith("5.")) return "Bài 5- Những giá trị làm nên thương hiệu";
    if (name.startsWith("6.")) return "Bài 6- Bên ngoài";
    if (name.startsWith("8.")) return "Bài 8- sản phẩm";
    if (name.startsWith("9.")) return "Bài 9- Ý nghĩa không gian mới";
    if (name.startsWith("10.")) return "Bài 10- Lắng nghe";
    if (name.startsWith("11.")) return "Bài 11- Hứa hẹn";
    return "";
  }

  function buildImageCandidates(name) {
    const list = [];
    const folder = getFolderForImage(name);
    if (folder) {
      const encodedFolder = encodeURIComponent(folder);
      IMAGE_EXTS.forEach((ext) => list.push("./images/" + encodedFolder + "/" + name + ext));
    }
    IMAGE_EXTS.forEach((ext) => list.push("./images/" + name + ext));
    IMAGE_EXTS.forEach((ext) => list.push("./" + name + ext));
    return list;
  }

  function createCardThumb(imageName, altText) {
    const wrap = document.createElement("div");
    wrap.className = "story-card-thumb";

    if (!imageName) {
      wrap.innerHTML = `<div class="thumb-fallback"><strong>Fresh Garden</strong><span>Chưa gán mã ảnh</span></div>`;
      return wrap;
    }

    const candidates = buildImageCandidates(imageName);
    let idx = 0;

    const img = document.createElement("img");
    img.alt = altText || "Ảnh " + imageName;
    img.loading = "lazy";
    img.src = candidates[idx];

    img.onerror = function () {
      idx++;
      if (idx < candidates.length) {
        img.src = candidates[idx];
      } else {
        wrap.textContent = "";
        const fb = document.createElement("div");
        fb.className = "thumb-fallback";
        const folder = getFolderForImage(imageName);
        const displayPath = folder ? "images/" + folder + "/" + imageName + ".jpg" : "images/" + imageName + ".jpg";
        fb.innerHTML = `<strong>Chờ ảnh: ${displayPath}</strong><span>${altText || "Tải ảnh về đặt vào thư mục trên"}</span>`;
        wrap.appendChild(fb);
      }
    };

    wrap.appendChild(img);
    return wrap;
  }

  function createArticleFigure(imageName, captionText) {
    const wrap = document.createElement("div");
    const candidates = buildImageCandidates(imageName);
    let idx = 0;

    const fig = document.createElement("figure");
    fig.className = "article-figure";

    const img = document.createElement("img");
    img.alt = captionText || "Ảnh " + imageName;
    img.loading = "lazy";
    img.src = candidates[idx];

    img.onerror = function () {
      idx++;
      if (idx < candidates.length) {
        img.src = candidates[idx];
      } else {
        wrap.textContent = "";
        const ph = document.createElement("div");
        ph.className = "img-placeholder";

        const title = document.createElement("strong");
        title.textContent = "Vị trí chèn ảnh: ";

        const folder = getFolderForImage(imageName);
        const code = document.createElement("code");
        code.textContent = folder ? "images/" + folder + "/" + imageName + ".jpg" : "images/" + imageName + ".jpg";

        const br = document.createElement("br");
        const desc = document.createElement("span");
        desc.textContent = captionText || "Hỗ trợ .jpg, .png, .jpeg, .webp";

        ph.appendChild(title);
        ph.appendChild(code);
        ph.appendChild(br);
        ph.appendChild(desc);
        wrap.appendChild(ph);
      }
    };

    fig.appendChild(img);

    if (captionText) {
      const cap = document.createElement("figcaption");
      cap.textContent = captionText;
      fig.appendChild(cap);
    }

    wrap.appendChild(fig);
    return wrap;
  }

  /* ---------- Video Slot (trang Không gian & trong bài viết) ---------- */
  function populateVideoContainer(container) {
    if (!container) return;
    const url = typeof SPACE_VIDEO_URL === "string" ? SPACE_VIDEO_URL.trim() : "";
    if (url) {
      container.textContent = "";
      if (url.includes("youtube.com") || url.includes("youtu.be") || url.includes("vimeo.com") || url.includes("drive.google.com")) {
        const iframe = document.createElement("iframe");
        iframe.src = url;
        iframe.title = "Video không gian Fresh Garden";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        container.appendChild(iframe);
      } else {
        const video = document.createElement("video");
        video.src = url;
        video.controls = true;
        video.playsInline = true;
        container.appendChild(video);
      }
      return;
    }

    // Tự động kiểm tra file video cục bộ ./video/khong-gian.mp4
    const testVideo = document.createElement("video");
    testVideo.src = "./video/khong-gian.mp4";
    testVideo.controls = true;
    testVideo.playsInline = true;
    testVideo.onloadedmetadata = function () {
      container.textContent = "";
      container.appendChild(testVideo);
    };
  }

  function initSpaceVideo() {
    populateVideoContainer(document.getElementById("video-container-space"));
  }

  /* ---------- Render Danh Sách Bài Viết ---------- */
  function createStoryCard(art, isFeatured) {
    const card = document.createElement("article");
    card.className = isFeatured ? "featured-article-card" : "story-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    const open = function () {
      navigateTo("article/" + art.slug);
    };

    card.addEventListener("click", open);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    card.appendChild(createCardThumb(art.cover, art.title));

    const body = document.createElement("div");
    body.className = "story-card-body";

    const top = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = art.title;
    const p = document.createElement("p");
    p.textContent = art.summary;
    top.appendChild(h3);
    top.appendChild(p);

    const meta = document.createElement("div");
    meta.className = "card-meta-row";

    const link = document.createElement("span");
    link.className = "more-link";
    link.textContent = "Đọc chi tiết →";

    meta.appendChild(link);

    body.appendChild(top);
    body.appendChild(meta);
    card.appendChild(body);

    return card;
  }

  function renderCategoryGrids() {
    const grids = {
      rebrand: document.getElementById("grid-rebrand"),
      space: document.getElementById("grid-space"),
      product: document.getElementById("grid-product"),
      story: document.getElementById("grid-story")
    };

    Object.values(grids).forEach((g) => {
      if (g) g.textContent = "";
    });

    const SPACE_SHOWCASE_SLUGS = ["khong-gian-ben-ngoai-cua-hang", "khong-gian-ben-trong-cua-hang"];

    ALL_ARTICLES.forEach((art) => {
      if (art.category === "space" && SPACE_SHOWCASE_SLUGS.includes(art.slug)) return;
      const target = grids[art.category];
      if (!target) return;
      const isFeatured = art.category === "product";
      target.appendChild(createStoryCard(art, isFeatured));
    });
  }

  /* ---------- Render Không Gian: Bên ngoài -> Bên trong (Video ở giữa) ---------- */
  function renderSpaceShowcase() {
    const root = document.getElementById("space-showcase");
    if (!root) return;
    root.textContent = "";

    const items = [
      { slug: "khong-gian-ben-ngoai-cua-hang", badge: "Không gian bên ngoài" },
      { slug: "khong-gian-ben-trong-cua-hang", badge: "Không gian bên trong" }
    ];

    items.forEach((item) => {
      const art = ALL_ARTICLES.find((a) => a.slug === item.slug);
      if (!art) return;

      const sec = document.createElement("article");
      sec.className = "space-section-card";

      const badge = document.createElement("span");
      badge.className = "chapter-badge";
      badge.textContent = item.badge;

      const h2 = document.createElement("h2");
      h2.className = "space-section-title";
      h2.textContent = art.title;

      const content = document.createElement("div");
      content.className = "article-content";
      renderArticleBlocks(art.blocks, content);

      sec.appendChild(badge);
      sec.appendChild(h2);
      sec.appendChild(content);
      root.appendChild(sec);
    });
  }

  /* ---------- Render Chi Tiết Bài Viết ---------- */
  function renderArticleBlocks(blocks, container) {
    container.textContent = "";
    blocks.forEach((b) => {
      if (b.type === "h2" || b.type === "h4") {
        const el = document.createElement("h2");
        el.textContent = b.text;
        container.appendChild(el);
      } else if (b.type === "p") {
        const el = document.createElement("p");
        el.textContent = b.text;
        container.appendChild(el);
      } else if (b.type === "img") {
        container.appendChild(createArticleFigure(b.name, b.caption));
      } else if (b.type === "video") {
        const slot = document.createElement("div");
        slot.className = "video-slot";
        const label = document.createElement("span");
        label.className = "video-slot-label";
        label.textContent = b.caption || "Video không gian Fresh Garden";
        const wrap = document.createElement("div");
        wrap.className = "video-player-wrap";
        const note = document.createElement("div");
        note.className = "video-empty-note";
        note.innerHTML = "<strong>Khu vực phát video sẵn sàng</strong>Đặt file <code>video/khong-gian.mp4</code> hoặc điền link vào <code>SPACE_VIDEO_URL</code> trong <code>js/data.js</code>.";
        wrap.appendChild(note);
        slot.appendChild(label);
        slot.appendChild(wrap);
        container.appendChild(slot);
        populateVideoContainer(wrap);
      } else if (b.type === "ul") {
        const ul = document.createElement("ul");
        b.items.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          ul.appendChild(li);
        });
        container.appendChild(ul);
      } else if (b.type === "table") {
        const scrollWrap = document.createElement("div");
        scrollWrap.className = "table-scroll";

        const tbl = document.createElement("table");
        const thead = document.createElement("thead");
        const trHead = document.createElement("tr");
        b.headers.forEach((h) => {
          const th = document.createElement("th");
          th.textContent = h;
          trHead.appendChild(th);
        });
        thead.appendChild(trHead);
        tbl.appendChild(thead);

        const tbody = document.createElement("tbody");
        b.rows.forEach((r) => {
          const tr = document.createElement("tr");
          r.forEach((cell) => {
            const td = document.createElement("td");
            td.textContent = cell;
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
        tbl.appendChild(tbody);
        scrollWrap.appendChild(tbl);
        container.appendChild(scrollWrap);
      }
    });
  }

  function renderArticleDetail(slug) {
    const art = ALL_ARTICLES.find((a) => a.slug === slug) || ALL_ARTICLES[0];
    if (!art) return;

    activeArticleSlug = art.slug;

    const titleEl = document.getElementById("article-page-title");
    const bodyEl = document.getElementById("article-page-body");
    const prevBtn = document.getElementById("article-prev-btn");
    const nextBtn = document.getElementById("article-next-btn");

    const catInfo = CATEGORY_META[art.category] || { label: "Bài viết" };
    if (titleEl) titleEl.textContent = art.title;
    if (bodyEl) renderArticleBlocks(art.blocks, bodyEl);

    // Phân trang bài viết ngay trong cùng chuyên mục
    const sameCat = ALL_ARTICLES.filter((a) => a.category === art.category);
    const pos = sameCat.findIndex((a) => a.slug === art.slug);

    if (prevBtn) {
      prevBtn.disabled = pos <= 0;
      prevBtn.onclick = function () {
        if (pos > 0) navigateTo("article/" + sameCat[pos - 1].slug);
      };
    }

    if (nextBtn) {
      nextBtn.disabled = pos < 0 || pos >= sameCat.length - 1;
      nextBtn.onclick = function () {
        if (pos >= 0 && pos < sameCat.length - 1) {
          navigateTo("article/" + sameCat[pos + 1].slug);
        }
      };
    }

    const backBtn = document.getElementById("back-to-category");
    if (backBtn) {
      backBtn.textContent = "← Quay lại " + catInfo.label;
      backBtn.onclick = function () {
        navigateTo(art.category);
      };
    }

    showView("article", art.category);
  }

  /* ---------- Điều Hướng & Hash Routing ---------- */
  function showView(pageKey, activeNavKey) {
    allPages.forEach((sec) => {
      sec.classList.toggle("active", sec.id === "page-" + pageKey);
    });

    const highlightKey = activeNavKey || pageKey;
    navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === highlightKey);
    });

    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
    refreshScrollReveal();
  }

  function navigateTo(route) {
    const clean = route.replace(/^#/, "");
    if (window.location.hash !== "#" + clean) {
      window.location.hash = clean;
    } else {
      handleHashChange();
    }
  }

  function handleHashChange() {
    const raw = window.location.hash.replace(/^#/, "").trim();
    if (!raw || raw === "home") {
      showView("home", "home");
      return;
    }

    if (raw.startsWith("article/")) {
      const slug = raw.slice("article/".length);
      renderArticleDetail(slug);
      return;
    }

    if (PAGE_KEYS.includes(raw) && raw !== "article") {
      showView(raw, raw);
      return;
    }

    showView("home", "home");
  }

  /* ---------- Mobile Menu ---------- */
  function closeMobileMenu() {
    if (!navLinksEl || !navToggleBtn) return;
    navLinksEl.classList.remove("open");
    navToggleBtn.setAttribute("aria-expanded", "false");
  }

  if (navToggleBtn && navLinksEl) {
    navToggleBtn.addEventListener("click", function () {
      const isOpen = navLinksEl.classList.toggle("open");
      navToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  /* ---------- Gắn sự kiện click cho nút điều hướng ---------- */
  document.addEventListener("click", function (e) {
    const trigger = e.target.closest("[data-page]");
    if (!trigger) return;
    const targetPage = trigger.getAttribute("data-page");
    if (targetPage) {
      e.preventDefault();
      navigateTo(targetPage);
    }
  });

  /* ---------- Form Liên Hệ ---------- */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const note = document.getElementById("sent-note");
      if (note) {
        note.textContent = "Cảm ơn bạn! Lời nhắn đã được ghi nhận tại Fresh Garden.";
      }
      contactForm.reset();
    });
  }

  /* ---------- Render Câu Chuyện Trang Chủ (Bài 1) ---------- */
  function renderHomeStory() {
    const root = document.getElementById("home-story");
    if (!root || typeof HOME_STORY_DATA === "undefined") return;
    root.textContent = "";

    const header = document.createElement("div");
    header.className = "home-story-header";

    const kicker = document.createElement("div");
    kicker.className = "page-kicker";
    kicker.textContent = HOME_STORY_DATA.kicker;

    const h2 = document.createElement("h2");
    h2.textContent = HOME_STORY_DATA.title;

    header.appendChild(kicker);
    header.appendChild(h2);

    HOME_STORY_DATA.intros.forEach((txt) => {
      const p = document.createElement("p");
      p.textContent = txt;
      header.appendChild(p);
    });
    root.appendChild(header);

    const list = document.createElement("div");
    list.className = "story-chapters";

    HOME_STORY_DATA.chapters.forEach((ch, idx) => {
      const card = document.createElement("article");
      card.className = "story-chapter" + (idx % 2 === 1 ? " reverse" : "");

      const textCol = document.createElement("div");
      textCol.className = "chapter-text";

      const badge = document.createElement("span");
      badge.className = "chapter-badge";
      badge.textContent = ch.badge;

      const h3 = document.createElement("h3");
      h3.textContent = ch.title;

      textCol.appendChild(badge);
      textCol.appendChild(h3);

      ch.paragraphs.forEach((txt) => {
        const p = document.createElement("p");
        p.textContent = txt;
        textCol.appendChild(p);
      });

      const mediaCol = document.createElement("div");
      mediaCol.className = "chapter-media";
      mediaCol.appendChild(createArticleFigure(ch.image, ch.caption));

      card.appendChild(textCol);
      card.appendChild(mediaCol);
      list.appendChild(card);
    });

    root.appendChild(list);

    if (HOME_STORY_DATA.conclusion) {
      const box = document.createElement("div");
      box.className = "story-conclusion";
      const ch3 = document.createElement("h3");
      ch3.textContent = HOME_STORY_DATA.conclusion.title;
      box.appendChild(ch3);
      HOME_STORY_DATA.conclusion.paragraphs.forEach((txt) => {
        const p = document.createElement("p");
        p.textContent = txt;
        box.appendChild(p);
      });
      root.appendChild(box);
    }
  }

  /* ---------- Chọn Vị Bánh (Quiz tương tác ở trang Sản phẩm) ---------- */
  function initFlavorQuiz() {
    const root = document.getElementById("flavor-quiz");
    if (!root || typeof FLAVOR_QUIZ_DATA === "undefined") return;
    root.textContent = "";

    const header = document.createElement("div");
    header.className = "quiz-header";
    header.innerHTML =
      `<span class="quiz-eyebrow">${FLAVOR_QUIZ_DATA.eyebrow}</span>` +
      `<h2>${FLAVOR_QUIZ_DATA.title}</h2>` +
      `<p>${FLAVOR_QUIZ_DATA.subtitle}</p>`;

    const card = document.createElement("div");
    card.className = "quiz-card";

    const progress = document.createElement("div");
    progress.className = "quiz-progress";
    const progressBar = document.createElement("div");
    progressBar.className = "quiz-progress-bar";
    progress.appendChild(progressBar);

    const body = document.createElement("div");
    body.className = "quiz-body";

    card.appendChild(progress);
    card.appendChild(body);
    root.appendChild(header);
    root.appendChild(card);

    let step = 0;
    let votes = [0, 0, 0];

    function renderStep() {
      body.textContent = "";
      const total = FLAVOR_QUIZ_DATA.questions.length;

      if (step < total) {
        progressBar.style.width = (((step + 1) / total) * 100).toFixed(4) + "%";
        const q = FLAVOR_QUIZ_DATA.questions[step];

        const label = document.createElement("div");
        label.className = "quiz-step-label";
        label.textContent = `CÂU HỎI ${step + 1} / ${total}`;

        const h3 = document.createElement("h3");
        h3.className = "quiz-question";
        h3.textContent = q.question;

        const opts = document.createElement("div");
        opts.className = "quiz-options";

        q.options.forEach((optText, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "quiz-opt-btn";
          btn.textContent = optText;
          btn.addEventListener("click", function () {
            votes[idx] = (votes[idx] || 0) + 1;
            step++;
            renderStep();
          });
          opts.appendChild(btn);
        });

        body.appendChild(label);
        body.appendChild(h3);
        body.appendChild(opts);
      } else {
        progressBar.style.width = "100%";
        let bestIdx = 0;
        if (votes[1] > votes[bestIdx]) bestIdx = 1;
        if (votes[2] > votes[bestIdx]) bestIdx = 2;
        if (votes[0] === votes[1] && votes[1] === votes[2]) bestIdx = 0;

        const res = FLAVOR_QUIZ_DATA.results[bestIdx];
        const wrap = document.createElement("div");
        wrap.className = "quiz-result";

        const candidates = buildImageCandidates(res.image);
        let imgIdx = 0;
        const img = document.createElement("img");
        img.className = "quiz-result-img";
        img.alt = res.title;
        img.src = candidates[imgIdx];
        img.onerror = function () {
          imgIdx++;
          if (imgIdx < candidates.length) img.src = candidates[imgIdx];
        };

        const info = document.createElement("div");
        const tag = document.createElement("span");
        tag.className = "quiz-result-tag";
        tag.textContent = res.tag;

        const h3 = document.createElement("h3");
        h3.textContent = res.title;

        const p = document.createElement("p");
        p.textContent = res.description;

        const actions = document.createElement("div");
        actions.className = "quiz-actions";

        const ctaBtn = document.createElement("button");
        ctaBtn.type = "button";
        ctaBtn.className = "btn-main";
        ctaBtn.textContent = "Xem thực đơn chi tiết →";
        ctaBtn.addEventListener("click", function () {
          navigateTo("article/thuc-don-fresh-garden-cho-nhung-buoi-ngoi-lai");
        });

        const resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "btn-ghost";
        resetBtn.textContent = "Chọn lại từ đầu";
        resetBtn.addEventListener("click", function () {
          step = 0;
          votes = [0, 0, 0];
          renderStep();
        });

        actions.appendChild(ctaBtn);
        actions.appendChild(resetBtn);

        info.appendChild(tag);
        info.appendChild(h3);
        info.appendChild(p);
        info.appendChild(actions);

        wrap.appendChild(img);
        wrap.appendChild(info);
        body.appendChild(wrap);
      }
    }

    renderStep();
  }

  /* ---------- Render Thực Đơn Tiêu Biểu (Sản phẩm) ---------- */
  function renderProductMenu() {
    const grid = document.getElementById("product-menu-grid");
    if (!grid || typeof PRODUCT_MENU_ITEMS === "undefined") return;
    grid.textContent = "";

    PRODUCT_MENU_ITEMS.forEach((item) => {
      const card = document.createElement("article");
      card.className = "menu-item-card";

      const thumb = document.createElement("div");
      thumb.className = "menu-item-thumb";
      const candidates = buildImageCandidates(item.image);
      let idx = 0;
      const img = document.createElement("img");
      img.alt = item.name;
      img.loading = "lazy";
      img.src = candidates[idx];
      img.onerror = function () {
        idx++;
        if (idx < candidates.length) img.src = candidates[idx];
      };
      thumb.appendChild(img);

      const body = document.createElement("div");
      body.className = "menu-item-body";

      const cat = document.createElement("span");
      cat.className = "menu-item-cat";
      cat.textContent = item.category;

      const h3 = document.createElement("h3");
      h3.textContent = item.name;

      const p = document.createElement("p");
      p.textContent = item.desc;

      const price = document.createElement("div");
      price.className = "menu-item-price";
      price.textContent = item.price;

      body.appendChild(cat);
      body.appendChild(h3);
      body.appendChild(p);
      body.appendChild(price);

      card.appendChild(thumb);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ---------- Lightbox Bấm Xem Toàn Ảnh ---------- */
  function initLightbox() {
    const modal = document.getElementById("img-lightbox");
    const modalImg = document.getElementById("lightbox-img");
    const modalCap = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    if (!modal || !modalImg) return;

    function openLightbox(src, caption) {
      modalImg.src = src;
      modalImg.alt = caption || "";
      if (modalCap) modalCap.textContent = caption || "";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      modal.hidden = true;
      modalImg.src = "";
      document.body.style.overflow = "";
    }

    document.addEventListener("click", function (e) {
      const targetImg = e.target.closest(".article-figure img, .menu-item-thumb img, .quiz-result-img, .featured-article-card .story-card-thumb img");
      if (!targetImg) return;
      e.stopPropagation();
      const fig = targetImg.closest("figure");
      const capEl = fig ? fig.querySelector("figcaption") : null;
      const caption = capEl ? capEl.textContent : targetImg.alt;
      openLightbox(targetImg.currentSrc || targetImg.src, caption);
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeLightbox();
    });
  }

  /* ---------- Hiệu Ứng Cuộn Trang, Thanh Tiến Trình & Nút Lên Đầu Trang ---------- */
  let revealObserver = null;

  function refreshScrollReveal() {
    const targets = document.querySelectorAll(
      ".page-view.active .highlight-card, " +
      ".page-view.active .story-chapter, " +
      ".page-view.active .story-conclusion, " +
      ".page-view.active .story-card, " +
      ".page-view.active .featured-article-card, " +
      ".page-view.active .space-section-card, " +
      ".page-view.active .menu-item-card, " +
      ".page-view.active .moment-card, " +
      ".page-view.active .flavor-quiz-section, " +
      ".page-view.active .quote-banner, " +
      ".page-view.active .contact-box"
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el, idx) => {
      el.classList.add("reveal-item");
      el.style.transitionDelay = Math.min((idx % 4) * 60, 180) + "ms";
      revealObserver.observe(el);
    });
  }

  function initScrollEffects() {
    const bar = document.getElementById("scroll-progress");
    const topBtn = document.getElementById("back-to-top");

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) {
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        bar.style.width = pct.toFixed(2) + "%";
      }
      if (topBtn) {
        topBtn.classList.toggle("visible", scrollTop > 320);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    if (topBtn) {
      topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    onScroll();
  }

  /* ---------- Khởi Tạo ---------- */
  window.addEventListener("hashchange", handleHashChange);
  renderHomeStory();
  renderSpaceShowcase();
  renderCategoryGrids();
  initFlavorQuiz();
  renderProductMenu();
  initSpaceVideo();
  initLightbox();
  initScrollEffects();
  handleHashChange();
})();

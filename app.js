(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const main = $("main");
  let photos = {};
  let current = [];   // 현재 화면의 사진 경로 목록 (라이트박스용)
  let lbIndex = 0;

  /* ---------- 사진 저장 억제 + 저작권 표시 ---------- */
  // 우클릭 메뉴와 끌어서 저장을 막습니다. (스크린샷·개발자도구까지는 막을 수 없는 "억제책"입니다)
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".grid, .lightbox")) e.preventDefault();
  });
  document.addEventListener("dragstart", (e) => {
    if (e.target.tagName === "IMG") e.preventDefault();
  });
  const copy = document.createElement("p");
  copy.className = "copyright";
  copy.textContent = S.copyright || `\u00A9 ${new Date().getFullYear()} ${S.name}. All rights reserved.`;
  document.querySelector(".side").appendChild(copy);

  /* ---------- 맨 위로 버튼 (모바일) ---------- */
  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "to-top";
  topBtn.hidden = true;
  topBtn.setAttribute("aria-label", "맨 위로");
  topBtn.innerHTML = "&#8593;";
  document.body.appendChild(topBtn);
  topBtn.addEventListener("click", () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  });
  const toggleTop = () => { topBtn.hidden = window.scrollY < 500; };
  window.addEventListener("scroll", toggleTop, { passive: true });
  toggleTop();

  /* ---------- 기본 세팅 ---------- */
  $("siteName").textContent = S.name;
  $("tagline").textContent = S.tagline;
  document.title = S.name;

  const firstKey = (c) => (c.children && c.children.length ? `${c.folder}/${c.children[0].folder}` : c.folder);

  // active = 현재 키 ("cosmetics", "personal/tokyo", "contact"), top = 현재 상위 메뉴 폴더
  function renderNav(active, top) {
    const items = [];
    S.categories.forEach((c) => {
      const open = c.children && c.children.length && top === c.folder;
      items.push(`<a href="#${firstKey(c)}" ${active === c.folder || open ? 'aria-current="page"' : ""}>${c.label}</a>`);
      if (open) {
        c.children.forEach((ch) => {
          const key = `${c.folder}/${ch.folder}`;
          items.push(`<a class="sub" href="#${key}" ${active === key ? 'aria-current="page"' : ""}>${ch.label}</a>`);
        });
      }
    });
    items.push('<div class="gap"></div>');
    items.push(`<a class="minor" href="#contact" ${active === "contact" ? 'aria-current="page"' : ""}>Contact</a>`);
    $("nav").innerHTML = items.join("");
  }

  /* ---------- 갤러리 ---------- */
  let galleryLabel = "";
  let galleryCols = 0;

  // 화면 폭에 따른 열 개수 (PC 3열 / 태블릿 2열 / 모바일 1열)
  const colCount = () => (window.innerWidth <= 760 ? 1 : window.innerWidth <= 1100 ? 2 : 3);

  function renderGallery(key, label, order) {
    const files = (photos[key] || []).slice();
    if (order === "desc") files.reverse();   // 번호 높은 것부터
    current = files.map((f) => `photos/${key}/${encodeURIComponent(f)}`);
    galleryLabel = label;

    if (!files.length) {
      galleryCols = 0;
      main.innerHTML = `<p class="empty"><code>photos/${key}/</code> 폴더에 사진을 넣고 <code>node build.js</code>를 실행하면 여기에 나타납니다.</p>`;
      return;
    }
    drawGrid();
  }

  // 사진을 왼쪽→오른쪽, 위→아래 순서로 읽히도록 열에 한 장씩 번갈아 배치
  function drawGrid() {
    const n = colCount();
    galleryCols = n;
    const cols = Array.from({ length: n }, () => []);
    current.forEach((src, i) => cols[i % n].push(i));

    main.innerHTML = '<div class="grid">' + cols.map((idxs) =>
      '<div class="col">' + idxs.map((i) =>
        `<button type="button" data-i="${i}" aria-label="${galleryLabel} 사진 ${i + 1} 크게 보기"><img src="${current[i]}" alt="${galleryLabel} ${i + 1}" loading="lazy" decoding="async"></button>`
      ).join("") + "</div>"
    ).join("") + "</div>";

    main.querySelectorAll("img").forEach((img) => {
      if (img.complete) img.classList.add("in");
      else img.addEventListener("load", () => img.classList.add("in"));
      img.addEventListener("error", () => img.classList.add("in"));
    });
  }

  // 창 크기를 바꿔 열 개수가 달라지면 다시 배치
  window.addEventListener("resize", () => {
    if (galleryCols && colCount() !== galleryCols) drawGrid();
  });

  main.addEventListener("click", (e) => {
    const b = e.target.closest(".grid button");
    if (b) openLightbox(+b.dataset.i);
  });

  /* ---------- 라이트박스 ---------- */
  const lb = $("lightbox"), lbImg = $("lbImg");
  function showLb() { lbImg.src = current[lbIndex]; }
  function openLightbox(i) { lbIndex = i; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; $("lbClose").focus(); }
  function closeLightbox() { lb.hidden = true; lbImg.src = ""; document.body.style.overflow = ""; }
  function step(d) { lbIndex = (lbIndex + d + current.length) % current.length; showLb(); }
  $("lbClose").onclick = closeLightbox;
  $("lbPrev").onclick = () => step(-1);
  $("lbNext").onclick = () => step(1);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- Contact + 네이버지도 ---------- */
  function renderContact() {
    const c = S.contact, m = c.map;
    const rows = [];
    rows.push(`<dt>Email</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd>`);
    rows.push(`<dt>Instagram</dt><dd><a href="${c.instagram}" target="_blank" rel="noopener">${c.instagramLabel}</a></dd>`);
    if (c.address) rows.push(`<dt>Address</dt><dd>${c.address}</dd>`);

    const q = encodeURIComponent(m.geocodeQuery || c.address || m.markerTitle);
    main.innerHTML = `
      <section class="contact">
        <h2>Contact</h2>
        <dl>${rows.join("")}</dl>
        <div id="map" role="img" aria-label="스튜디오 위치 지도"></div>
        <p class="map-note"><a href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener">네이버지도에서 크게 보기</a></p>
      </section>`;
    loadNaver(() => initMap(m));
  }

  function loadNaver(cb) {
    if (window.naver && naver.maps) return cb();
    const s = document.createElement("script");
    s.src = "https://openapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=" + encodeURIComponent(S.naverClientId) + "&submodules=geocoder";
    s.onload = cb;
    s.onerror = () => mapError("지도를 불러오지 못했습니다. 네트워크를 확인해주세요.");
    document.head.appendChild(s);
  }
  function initMap(m) {
    const el = $("map");
    if (!el || !(window.naver && naver.maps)) return;
    const draw = (lat, lng) => {
      const pos = new naver.maps.LatLng(lat, lng);
      const map = new naver.maps.Map(el, { center: pos, zoom: m.zoom, scaleControl: false, mapDataControl: false });
      new naver.maps.Marker({ position: pos, map, title: m.markerTitle });
    };
    // 주소 → 좌표 변환, 실패하면 설정 파일의 lat/lng 사용
    if (m.geocodeQuery && naver.maps.Service && naver.maps.Service.geocode) {
      naver.maps.Service.geocode({ query: m.geocodeQuery }, (status, res) => {
        const a = status === naver.maps.Service.Status.OK && res.v2 && res.v2.addresses && res.v2.addresses[0];
        a ? draw(parseFloat(a.y), parseFloat(a.x)) : draw(m.lat, m.lng);
      });
    } else draw(m.lat, m.lng);
  }
  function mapError(msg) { const el = $("map"); if (el) el.innerHTML = `<p class="empty" style="padding:20px">${msg}</p>`; }
  // 인증 실패(등록되지 않은 도메인 등) 시 네이버가 호출하는 함수
  window.navermap_authFailure = () =>
    mapError("네이버지도 인증에 실패했습니다. 네이버 클라우드의 Web 서비스 URL에 이 사이트 주소를 등록했는지 확인해주세요.");

  /* ---------- 라우팅 (#still-life, #contact …) ---------- */
  function route() {
    const [h1, h2] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (h1 === "contact") { galleryCols = 0; renderNav("contact", null); renderContact(); window.scrollTo(0, 0); return; }

    const top = S.categories.find((c) => c.folder === h1) || S.categories[0];
    let key = top.folder, label = top.label;
    let order = top.photoOrder || S.photoOrder;   // 메뉴별 설정 > 기본 설정
    if (top.children && top.children.length) {
      const ch = top.children.find((c) => c.folder === h2) || top.children[0];
      key = `${top.folder}/${ch.folder}`;
      label = `${top.label} ${ch.label}`;
      order = ch.photoOrder || order;
    }
    renderNav(key, top.folder);
    renderGallery(key, label, order);
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  fetch("photos.json", { cache: "no-cache" })
    .then((r) => r.json())
    .catch(() => ({}))
    .then((data) => { photos = data; route(); });
})();

(function () {
  var data = window.CAMPUS_FOOD_DATA;
  var restaurants = data.restaurants;
  var schools = data.schools;

  // ---------- 路由：hash 切换页面 ----------
  function getPage() {
    var hash = (window.location.hash || "#home").slice(1);
    return hash === "" ? "home" : hash;
  }
  function setPage(pageId) {
    window.location.hash = pageId;
  }
  function syncNavAndPage() {
    var page = getPage();
    document.querySelectorAll(".page").forEach(function (el) {
      el.classList.toggle("active", el.id === page);
    });
    document.querySelectorAll(".nav-link").forEach(function (a) {
      var href = a.getAttribute("href");
      a.classList.toggle("active", href === "#" + page);
    });
    document.querySelectorAll(".bottom-nav-item").forEach(function (a) {
      a.classList.toggle("active", (a.getAttribute("data-page")) === page);
    });
    if (page === "map") {
      renderMap();
      renderMapSheetList();
    }
    if (page === "discover") renderDiscover();
    if (page === "reviews") renderReviews();
  }
  window.addEventListener("hashchange", syncNavAndPage);
  window.addEventListener("load", syncNavAndPage);

  // ---------- 首页：学校标签（可选，跳转发现并筛选） ----------
  document.querySelectorAll(".school-tag").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var school = btn.getAttribute("data-school");
      document.querySelectorAll(".school-tag").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      setPage("discover");
      setTimeout(function () {
        var sel = document.getElementById("filterSchool");
        if (sel) {
          sel.value = school === "all" ? "" : school;
          renderDiscover();
        }
      }, 50);
    });
  });

  // ---------- 地图：筛选标签 + 气泡标记 ----------
  function getMapFilterChip() {
    var active = document.querySelector(".map-chip.active");
    return (active && active.getAttribute("data-filter")) || "all";
  }
  function getMapRestaurants() {
    var chip = getMapFilterChip();
    var list = restaurants;
    if (chip === "nearby") {
      list = list;
    } else if (chip === "highScore") {
      list = list.filter(function (r) {
        return (r.score || 0) >= 4.0;
      });
    } else if (chip && chip !== "all" && chip !== "nearby") {
      list = list.filter(function (r) {
        return r.cuisine === chip;
      });
    }
    var q = (document.getElementById("mapSearch") || {}).value;
    if (q && q.trim()) {
      var low = q.trim().toLowerCase();
      list = list.filter(function (r) {
        return r.name.toLowerCase().indexOf(low) >= 0 || (r.cuisine && r.cuisine.indexOf(q.trim()) >= 0);
      });
    }
    return list;
  }
  function renderMap() {
    var list = getMapRestaurants();
    var container = document.getElementById("mapMarkers");
    if (!container) return;
    container.innerHTML = "";
    list.forEach(function (r, i) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = "map-bubble " + (r.verdict || "");
      var score = (r.score != null) ? r.score : 4.0;
      var scoreClass = score >= 4.5 ? " high" : "";
      var priceStr = (r.priceYuan != null) ? "¥" + r.priceYuan + "/人" : getPriceLabel(r.priceLevel);
      var recStr = (r.recommendCount != null) ? r.recommendCount + "推荐" : "";
      var left = r.x + (i % 3) * 2 - 2;
      var top = r.y + (i % 2) * 1.5 - 1;
      el.style.left = Math.max(2, Math.min(88, left)) + "%";
      el.style.top = Math.max(2, Math.min(88, top)) + "%";
      el.innerHTML =
        "<span class='bubble-score" + scoreClass + "'>" + score + "分</span>" +
        (recStr ? "<span class='bubble-recommend'>用户" + recStr + "</span>" : "") +
        "<span class='bubble-name'>" + escapeHtml(r.name) + "</span>" +
        "<span class='bubble-price'>" + priceStr + "</span>";
      el.setAttribute("aria-label", r.name);
      el.addEventListener("click", function () {
        openDetail(r.id);
      });
      container.appendChild(el);
    });
    var legend = document.getElementById("mapLegend");
    if (legend) {
      legend.innerHTML =
        "<span><span class='dot'></span> 默认</span>" +
        "<span><span class='dot 安利'></span> 安利</span>" +
        "<span><span class='dot 拔草'></span> 拔草</span>";
    }
  }
  document.querySelectorAll(".map-chip").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".map-chip").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      renderMap();
      renderMapSheetList();
    });
  });
  var mapSearchEl = document.getElementById("mapSearch");
  if (mapSearchEl) {
    mapSearchEl.addEventListener("input", function () {
      renderMap();
      renderMapSheetList();
    });
  }
  document.getElementById("mapZoomIn") &&
    document.getElementById("mapZoomIn").addEventListener("click", function () {
      document.querySelector(".map-canvas").classList.add("zoom-in");
    });
  document.getElementById("mapZoomOut") &&
    document.getElementById("mapZoomOut").addEventListener("click", function () {
      document.querySelector(".map-canvas").classList.remove("zoom-in");
    });
  document.getElementById("mapFab") &&
    document.getElementById("mapFab").addEventListener("click", function () {
      var sheet = document.querySelector(".map-bottom-sheet");
      if (sheet && sheet.classList.contains("collapsed")) {
        sheet.classList.remove("collapsed");
      }
    });
  var mapSheet = document.querySelector(".map-bottom-sheet");
  var mapSheetClose = document.getElementById("mapSheetClose");
  if (mapSheet && mapSheetClose) {
    mapSheetClose.addEventListener("click", function () {
      mapSheet.classList.toggle("collapsed");
    });
  }

  function renderMapSheetList() {
    var list = getMapRestaurants();
    var ul = document.getElementById("mapSheetList");
    if (!ul) return;
    ul.innerHTML = "";
    list.forEach(function (r) {
      var li = document.createElement("li");
      li.className = "restaurant-card";
      var priceStr = (r.priceYuan != null) ? "¥" + r.priceYuan + "/人" : getPriceLabel(r.priceLevel);
      var scoreStr = (r.score != null) ? r.score + "分" : "";
      li.innerHTML =
        "<div class='thumb'>" + (r.icon || "🍴") + "</div>" +
        "<div class='info'>" +
        "<h3 class='name'>" + escapeHtml(r.name) + (scoreStr ? " <span class='card-score'>" + scoreStr + "</span>" : "") + "</h3>" +
        "<p class='meta'>" + escapeHtml(r.cuisine) + " · " + priceStr + " · " + r.school + " 校</p>" +
        (r.verdict ? "<div class='verdicts'><span class='verdict-tag " + r.verdict + "'>" + r.verdict + "</span></div>" : "") +
        "</div>";
      li.addEventListener("click", function () {
        openDetail(r.id);
      });
      ul.appendChild(li);
    });
  }

  // ---------- 发现：筛选 + 列表 ----------
  function getFilteredRestaurants() {
    var school = (document.getElementById("filterSchool") || {}).value;
    var cuisine = (document.getElementById("filterCuisine") || {}).value;
    var price = (document.getElementById("filterPrice") || {}).value;
    var verdict = (document.getElementById("filterVerdict") || {}).value;
    return restaurants.filter(function (r) {
      if (school && r.school !== school) return false;
      if (cuisine && r.cuisine !== cuisine) return false;
      if (price && String(r.priceLevel) !== price) return false;
      if (verdict && r.verdict !== verdict) return false;
      return true;
    });
  }
  function renderDiscover() {
    var list = getFilteredRestaurants();
    var ul = document.getElementById("restaurantList");
    if (!ul) return;
    ul.innerHTML = "";
    list.forEach(function (r) {
      var li = document.createElement("li");
      li.className = "restaurant-card";
      var priceStr = (r.priceYuan != null) ? "¥" + r.priceYuan + "/人" : getPriceLabel(r.priceLevel);
      var scoreStr = (r.score != null) ? r.score + "分" : "";
      li.innerHTML =
        "<div class='thumb'>" +
        (r.icon || "🍴") +
        "</div>" +
        "<div class='info'>" +
        "<h3 class='name'>" +
        escapeHtml(r.name) +
        (scoreStr ? " <span class='card-score'>" + scoreStr + "</span>" : "") +
        "</h3>" +
        "<p class='meta'>" +
        escapeHtml(r.cuisine) +
        " · " +
        priceStr +
        " · " +
        r.school +
        " 校周边" +
        (r.recommendCount != null ? " · " + r.recommendCount + "推荐" : "") +
        "</p>" +
        "<div class='verdicts'>" +
        (r.verdict
          ? "<span class='verdict-tag " + r.verdict + "'>" + r.verdict + "</span>"
          : "") +
        "</div>" +
        "</div>";
      li.addEventListener("click", function () {
        openDetail(r.id);
      });
      ul.appendChild(li);
    });
  }
  ["filterSchool", "filterCuisine", "filterPrice", "filterVerdict"].forEach(
    function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("change", renderDiscover);
    }
  );

  // ---------- 学生说：按点评聚合展示 ----------
  function renderReviews() {
    var feed = document.getElementById("reviewFeed");
    if (!feed) return;
    var items = [];
    restaurants.forEach(function (r) {
      (r.reviews || []).forEach(function (rev) {
        items.push({
          restaurant: r.name,
          restaurantId: r.id,
          verdict: rev.verdict,
          author: rev.author,
          text: rev.text,
        });
        return;
      });
    });
    items.sort(function () {
      return Math.random() - 0.5;
    });
    feed.innerHTML = "";
    items.slice(0, 12).forEach(function (item) {
      var card = document.createElement("div");
      card.className = "review-card " + item.verdict;
      card.innerHTML =
        "<div class='head'>" +
        "<div class='avatar'>👤</div>" +
        "<div>" +
        "<div class='author'>" +
        escapeHtml(item.author) +
        "</div>" +
        "<div class='restaurant-name'>" +
        escapeHtml(item.restaurant) +
        "</div>" +
        "</div>" +
        "<span class='verdict-badge " +
        item.verdict +
        "'>" +
        item.verdict +
        "</span>" +
        "</div>" +
        "<p class='text'>" +
        escapeHtml(item.text) +
        "</p>";
      card.style.cursor = "pointer";
      card.addEventListener("click", function () {
        openDetail(item.restaurantId);
      });
      feed.appendChild(card);
    });
  }

  // ---------- 详情弹层 ----------
  function openDetail(restaurantId) {
    var r = restaurants.find(function (x) {
      return x.id === restaurantId;
    });
    if (!r) return;
    var body = document.getElementById("detailBody");
    var modal = document.getElementById("detailModal");
    if (!body || !modal) return;
    var priceLabel = (r.priceYuan != null) ? "¥" + r.priceYuan + "/人" : (getPriceLabel(r.priceLevel) || "￥");
    var scoreLabel = (r.score != null) ? r.score + "分" : "";
    var recommendLabel = (r.recommendCount != null) ? " · " + r.recommendCount + "推荐" : "";
    var reviewsHtml = (r.reviews || [])
      .map(
        function (rev) {
          return (
            "<div class='detail-review-item'>" +
            "<div class='who'>" +
            escapeHtml(rev.author) +
            " · " +
            rev.verdict +
            "</div>" +
            escapeHtml(rev.text) +
            "</div>"
          );
        }
      )
      .join("");
    body.innerHTML =
      "<h2 class='detail-name'>" +
      escapeHtml(r.name) +
      (scoreLabel ? " <span class='detail-score'>" + scoreLabel + "</span>" : "") +
      "</h2>" +
      "<p class='detail-meta'>" +
      escapeHtml(r.cuisine) +
      " · " +
      priceLabel +
      " · " +
      r.school +
      " 校周边" +
      recommendLabel +
      "</p>" +
      "<div class='detail-verdicts'>" +
      (r.verdict
        ? "<span class='verdict-tag " +
          r.verdict +
          "'>" +
          r.verdict +
          "</span>"
        : "") +
      "</div>" +
      "<div class='detail-reviews'><h4>学生点评</h4>" +
      (reviewsHtml || "<p class='text-muted'>暂无点评</p>") +
      "</div>";
    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("is-open");
  }
  function closeModal() {
    var modal = document.getElementById("detailModal");
    if (modal) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }
  }
  document.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });
  document.getElementById("detailModal") &&
    document
      .getElementById("detailModal")
      .addEventListener("click", function (e) {
        if (e.target === this || e.target.hasAttribute("data-close")) {
          closeModal();
        }
      });

  function escapeHtml(s) {
    if (!s) return "";
    var div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }
})();

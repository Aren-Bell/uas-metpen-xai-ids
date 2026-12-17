(function () {
  var meta = window.DECK_META;
  var slides = window.SLIDES_DATA || [];
  var total = slides.length;

  var speakerMap = {};
  meta.speakers.forEach(function (sp) {
    speakerMap[sp.id] = sp;
  });

  var state = {
    current: 1,
    mode: "present",
    notesOpen: false,
    tocOpen: false,
    theme: "light",
    tocSpeaker: "all",
    tocQuery: "",
    readSpeaker: "all",
    readQuery: "",
    allReadNotesOpen: false
  };

  var appShell = document.getElementById("appShell");
  var loadingState = document.getElementById("loadingState");
  var slidesViewport = document.getElementById("slidesViewport");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var slideCounter = document.getElementById("slideCounter");
  var activeSpeakerBtn = document.getElementById("activeSpeakerBtn");
  var tocBtn = document.getElementById("tocBtn");
  var notesBtn = document.getElementById("notesBtn");
  var modeBtn = document.getElementById("modeBtn");
  var themeBtn = document.getElementById("themeBtn");
  var fsBtn = document.getElementById("fsBtn");

  var routeAlert = document.getElementById("routeAlert");
  var routeAlertMsg = document.getElementById("routeAlertMsg");
  var routeResetBtn = document.getElementById("routeResetBtn");
  var routeDismissBtn = document.getElementById("routeDismissBtn");

  var notesDrawer = document.getElementById("notesDrawer");
  var closeNotesBtn = document.getElementById("closeNotesBtn");
  var notesDrawerTitle = document.getElementById("notesDrawerTitle");
  var notesDrawerSpeaker = document.getElementById("notesDrawerSpeaker");
  var notesDrawerDuration = document.getElementById("notesDrawerDuration");
  var notesDrawerCue = document.getElementById("notesDrawerCue");
  var notesDrawerScript = document.getElementById("notesDrawerScript");
  var notesDrawerHandoff = document.getElementById("notesDrawerHandoff");

  var tocBackdrop = document.getElementById("tocBackdrop");
  var tocPanel = document.getElementById("tocPanel");
  var closeTocBtn = document.getElementById("closeTocBtn");
  var tocFilterRow = document.getElementById("tocFilterRow");
  var tocSpeakerSummary = document.getElementById("tocSpeakerSummary");
  var tocSearch = document.getElementById("tocSearch");
  var tocList = document.getElementById("tocList");
  var tocEmptyState = document.getElementById("tocEmptyState");
  var resetTocFilterBtn = document.getElementById("resetTocFilterBtn");

  var readFilterRow = document.getElementById("readFilterRow");
  var readSearch = document.getElementById("readSearch");
  var expandAllNotesBtn = document.getElementById("expandAllNotesBtn");
  var readEmptyState = document.getElementById("readEmptyState");
  var resetReadFilterBtn = document.getElementById("resetReadFilterBtn");

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function stripHtml(html) {
    return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  function matchesSlide(slide, speakerFilter, query) {
    if (speakerFilter !== "all" && slide.speakerId !== speakerFilter) {
      return false;
    }
    if (!query) {
      return true;
    }
    var q = query.toLowerCase();
    var sp = speakerMap[slide.speakerId];
    var hay = [
      String(slide.id),
      "slide " + slide.id,
      "slide " + pad2(slide.id),
      slide.section,
      slide.titlePlain,
      slide.footTopic,
      slide.footRef,
      slide.notes,
      sp ? sp.full : "",
      sp ? sp.short : "",
      stripHtml(slide.bodyHtml)
    ].join(" ").toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function renderSlideCard(slide) {
    var sp = speakerMap[slide.speakerId];
    var prog = (slide.id / total).toFixed(4);
    var cls = slide.isCover ? "slide is-cover" : "slide";
    var headHtml = "";

    if (!slide.isCover) {
      headHtml =
        '<div class="slide-head">' +
          '<div class="kick">' +
            '<span class="kick-sec">' + slide.section + '</span>' +
            '<span class="kick-line" aria-hidden="true"></span>' +
            '<span class="kick-speaker">' +
              '<span class="spk-tag">P' + sp.num + '</span>' +
              '<span>Pembicara ' + sp.num + ' · ' + sp.short + ' (Slide ' + sp.range + ')</span>' +
            '</span>' +
          '</div>' +
          '<h2>' + slide.titleHtml + '</h2>' +
        '</div>';
    }

    return (
      '<section class="' + cls + '" role="region" aria-label="Slide ' + slide.id + ' dari ' + total + ': ' + slide.titlePlain + '">' +
        headHtml +
        '<div class="slide-body">' + slide.bodyHtml + '</div>' +
        '<div class="slide-foot" style="--prog:' + prog + '">' +
          '<span class="foot-topic">' + slide.footTopic + '</span>' +
          '<span>' + slide.footRef + '</span>' +
          '<span class="foot-num">' + pad2(slide.id) + ' / ' + pad2(total) + '</span>' +
        '</div>' +
      '</section>'
    );
  }

  function renderReadNotes(slide) {
    var sp = speakerMap[slide.speakerId];
    var openAttr = state.allReadNotesOpen ? " open" : "";
    var handoffHtml = slide.handoff
      ? '<div class="notes-handoff">' + slide.handoff + '</div>'
      : '';
    return (
      '<details class="notes-card"' + openAttr + '>' +
        '<summary>' +
          '<span>Catatan pembicara · Slide ' + pad2(slide.id) + ' · Pembicara ' + sp.num + ' (' + sp.full + ')</span>' +
          '<span class="meta-badge">' + slide.duration + '</span>' +
        '</summary>' +
        '<div class="notes-inner">' +
          '<div class="notes-cue">Fokus visual: ' + slide.pointerCue + '</div>' +
          '<p class="notes-script">' + slide.notes + '</p>' +
          handoffHtml +
        '</div>' +
      '</details>'
    );
  }

  function updateNotesDrawer(slide) {
    var sp = speakerMap[slide.speakerId];
    notesDrawerTitle.textContent = "Catatan Pembicara · Slide " + pad2(slide.id) + " / " + pad2(total);
    notesDrawerSpeaker.textContent = "P" + sp.num + " · " + sp.full + " (" + sp.nim + ")";
    notesDrawerDuration.textContent = slide.duration;
    notesDrawerCue.textContent = "Fokus visual: " + slide.pointerCue;
    notesDrawerScript.textContent = slide.notes;
    if (slide.handoff) {
      notesDrawerHandoff.textContent = slide.handoff;
      notesDrawerHandoff.hidden = false;
    } else {
      notesDrawerHandoff.hidden = true;
    }
  }

  function renderFilterButtons(container, activeId, prefix) {
    var html =
      '<button type="button" class="filter-pill" data-filter-target="' + prefix + '" data-speaker="all" aria-pressed="' + (activeId === "all") + '">' +
        'Semua (' + total + ')' +
      '</button>';
    meta.speakers.forEach(function (sp) {
      var pressed = activeId === sp.id;
      html +=
        '<button type="button" class="filter-pill" data-filter-target="' + prefix + '" data-speaker="' + sp.id + '" aria-pressed="' + pressed + '">' +
          'P' + sp.num + ' · ' + sp.short + ' (' + sp.range + ')' +
        '</button>';
    });
    container.innerHTML = html;
  }

  function renderToc() {
    renderFilterButtons(tocFilterRow, state.tocSpeaker, "toc");

    if (state.tocSpeaker !== "all" && speakerMap[state.tocSpeaker]) {
      var spSel = speakerMap[state.tocSpeaker];
      tocSpeakerSummary.innerHTML =
        "<strong>" + spSel.full + " (" + spSel.nim + ")</strong> · Pembicara " + spSel.num +
        "<br>Bagian: " + spSel.domain + " · Slide " + spSel.range + " · Estimasi baca " + spSel.estTotal;
      tocSpeakerSummary.hidden = false;
    } else {
      tocSpeakerSummary.hidden = true;
    }

    var filtered = slides.filter(function (s) {
      return matchesSlide(s, state.tocSpeaker, state.tocQuery);
    });

    if (filtered.length === 0) {
      tocList.innerHTML = "";
      tocEmptyState.hidden = false;
      return;
    }

    tocEmptyState.hidden = true;
    tocList.innerHTML = filtered.map(function (s) {
      var sp = speakerMap[s.speakerId];
      var currentAttr = s.id === state.current ? ' aria-current="step"' : '';
      return (
        '<li>' +
          '<a class="toc-link" href="#' + s.id + '" data-toc-slide="' + s.id + '"' + currentAttr + '>' +
            '<span class="toc-link-top">' +
              '<span>Slide ' + pad2(s.id) + ' · ' + s.section + '</span>' +
              '<span>P' + sp.num + ' · ' + sp.short + ' (' + s.duration + ')</span>' +
            '</span>' +
            '<span class="toc-link-title">' + s.titlePlain + '</span>' +
          '</a>' +
        '</li>'
      );
    }).join("");
  }

  function renderStage() {
    if (loadingState) {
      loadingState.hidden = true;
    }

    appShell.classList.toggle("mode-present", state.mode === "present");
    appShell.classList.toggle("mode-read", state.mode === "read");
    appShell.classList.toggle("notes-open", state.mode === "present" && state.notesOpen);

    modeBtn.setAttribute("aria-pressed", String(state.mode === "read"));
    modeBtn.textContent = state.mode === "read" ? "Mode presentasi" : "Mode baca";

    notesBtn.setAttribute("aria-pressed", String(state.notesOpen));
    notesDrawer.hidden = !(state.mode === "present" && state.notesOpen);

    var activeSlide = slides[state.current - 1] || slides[0];
    var activeSp = speakerMap[activeSlide.speakerId];

    slideCounter.textContent = pad2(activeSlide.id) + " / " + pad2(total);
    prevBtn.disabled = activeSlide.id <= 1;
    nextBtn.disabled = activeSlide.id >= total;
    activeSpeakerBtn.textContent = "Baca: P" + activeSp.num + " · " + activeSp.short + " (" + activeSp.range + ")";

    updateNotesDrawer(activeSlide);

    if (state.mode === "present") {
      readEmptyState.hidden = true;
      slidesViewport.innerHTML = '<div class="slide-wrap">' + renderSlideCard(activeSlide) + '</div>';
    } else {
      renderFilterButtons(readFilterRow, state.readSpeaker, "read");
      expandAllNotesBtn.textContent = state.allReadNotesOpen ? "Tutup semua catatan" : "Buka semua catatan";
      var matched = slides.filter(function (s) {
        return matchesSlide(s, state.readSpeaker, state.readQuery);
      });
      if (matched.length === 0) {
        slidesViewport.innerHTML = "";
        readEmptyState.hidden = false;
      } else {
        readEmptyState.hidden = true;
        slidesViewport.innerHTML = matched.map(function (s) {
          return (
            '<article id="slide-' + s.id + '" class="slide-wrap">' +
              renderSlideCard(s) +
              renderReadNotes(s) +
            '</article>'
          );
        }).join("");
      }
    }

    if (state.tocOpen) {
      renderToc();
    }
  }

  function showRouteError(rawHash) {
    routeAlertMsg.textContent =
      "Nomor slide \"" + rawHash + "\" tidak ditemukan. Dek ini memiliki slide 1 sampai " + total + ".";
    routeAlert.hidden = false;
  }

  function hideRouteError() {
    routeAlert.hidden = true;
  }

  function goToSlide(num, updateHash) {
    var target = Math.max(1, Math.min(total, Number(num) || 1));
    state.current = target;
    hideRouteError();
    if (updateHash !== false) {
      var desired = "#" + target;
      if (window.location.hash !== desired) {
        history.replaceState(null, "", desired);
      }
    }
    renderStage();
    if (state.mode === "read") {
      var el = document.getElementById("slide-" + target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function parseHash() {
    var raw = window.location.hash;
    if (!raw || raw === "#" || raw === "#topBar" || raw === "#mainStage") {
      hideRouteError();
      goToSlide(state.current || 1, false);
      return;
    }
    var clean = raw.replace(/^#(?:slide-)?/i, "");
    if (/^\d+$/.test(clean)) {
      var n = parseInt(clean, 10);
      if (n >= 1 && n <= total) {
        goToSlide(n, false);
        return;
      }
    }
    showRouteError(raw);
    state.current = 1;
    renderStage();
  }

  function setTocOpen(open, speakerPreset) {
    state.tocOpen = Boolean(open);
    if (speakerPreset) {
      state.tocSpeaker = speakerPreset;
    }
    tocBtn.setAttribute("aria-expanded", String(state.tocOpen));
    tocPanel.hidden = !state.tocOpen;
    tocBackdrop.hidden = !state.tocOpen;
    if (state.tocOpen) {
      renderToc();
      closeTocBtn.focus();
    } else {
      tocBtn.focus();
    }
  }

  function setTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    var isDark = state.theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.textContent = isDark ? "Tema terang" : "Tema gelap";
    try {
      localStorage.setItem("uas_metpen_theme", state.theme);
    } catch (e) {}
  }

  prevBtn.addEventListener("click", function () {
    if (state.current > 1) {
      goToSlide(state.current - 1, true);
    }
  });

  nextBtn.addEventListener("click", function () {
    if (state.current < total) {
      goToSlide(state.current + 1, true);
    }
  });

  activeSpeakerBtn.addEventListener("click", function () {
    var activeSlide = slides[state.current - 1] || slides[0];
    setTocOpen(true, activeSlide.speakerId);
  });

  tocBtn.addEventListener("click", function () {
    setTocOpen(!state.tocOpen);
  });

  closeTocBtn.addEventListener("click", function () {
    setTocOpen(false);
  });

  tocBackdrop.addEventListener("click", function () {
    setTocOpen(false);
  });

  notesBtn.addEventListener("click", function () {
    state.notesOpen = !state.notesOpen;
    renderStage();
  });

  closeNotesBtn.addEventListener("click", function () {
    state.notesOpen = false;
    renderStage();
    notesBtn.focus();
  });

  modeBtn.addEventListener("click", function () {
    state.mode = state.mode === "present" ? "read" : "present";
    renderStage();
    if (state.mode === "read") {
      var el = document.getElementById("slide-" + state.current);
      if (el) {
        el.scrollIntoView({ block: "start" });
      }
    }
  });

  themeBtn.addEventListener("click", function () {
    setTheme(state.theme === "dark" ? "light" : "dark");
  });

  fsBtn.addEventListener("click", function () {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  });

  document.addEventListener("fullscreenchange", function () {
    var isFs = Boolean(document.fullscreenElement);
    fsBtn.setAttribute("aria-pressed", String(isFs));
    fsBtn.textContent = isFs ? "Keluar penuh" : "Layar penuh";
  });

  routeResetBtn.addEventListener("click", function () {
    goToSlide(1, true);
  });

  routeDismissBtn.addEventListener("click", function () {
    hideRouteError();
  });

  tocSearch.addEventListener("input", function (e) {
    state.tocQuery = e.target.value.trim();
    renderToc();
  });

  resetTocFilterBtn.addEventListener("click", function () {
    state.tocSpeaker = "all";
    state.tocQuery = "";
    tocSearch.value = "";
    renderToc();
  });

  readSearch.addEventListener("input", function (e) {
    state.readQuery = e.target.value.trim();
    renderStage();
  });

  resetReadFilterBtn.addEventListener("click", function () {
    state.readSpeaker = "all";
    state.readQuery = "";
    readSearch.value = "";
    renderStage();
  });

  expandAllNotesBtn.addEventListener("click", function () {
    state.allReadNotesOpen = !state.allReadNotesOpen;
    renderStage();
  });

  document.addEventListener("click", function (e) {
    var gotoBtn = e.target.closest("[data-goto]");
    if (gotoBtn) {
      var target = parseInt(gotoBtn.getAttribute("data-goto"), 10);
      if (target >= 1 && target <= total) {
        if (state.mode === "read" && state.readSpeaker !== "all") {
          state.readSpeaker = "all";
        }
        goToSlide(target, true);
      }
      return;
    }

    var filterBtn = e.target.closest("[data-filter-target]");
    if (filterBtn) {
      var targetGroup = filterBtn.getAttribute("data-filter-target");
      var spId = filterBtn.getAttribute("data-speaker") || "all";
      if (targetGroup === "toc") {
        state.tocSpeaker = spId;
        renderToc();
      } else if (targetGroup === "read") {
        state.readSpeaker = spId;
        renderStage();
      }
      return;
    }

    var tocSlideLink = e.target.closest("[data-toc-slide]");
    if (tocSlideLink) {
      e.preventDefault();
      var sNum = parseInt(tocSlideLink.getAttribute("data-toc-slide"), 10);
      if (state.mode === "read" && state.readSpeaker !== "all") {
        var chosenSlide = slides[sNum - 1];
        if (chosenSlide && chosenSlide.speakerId !== state.readSpeaker) {
          state.readSpeaker = "all";
        }
      }
      setTocOpen(false);
      goToSlide(sNum, true);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (state.tocOpen) {
        e.preventDefault();
        setTocOpen(false);
        return;
      }
      if (state.notesOpen && state.mode === "present") {
        e.preventDefault();
        state.notesOpen = false;
        renderStage();
        notesBtn.focus();
        return;
      }
      if (!routeAlert.hidden) {
        hideRouteError();
        return;
      }
    }

    var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }

    var onInteractive = Boolean(e.target && e.target.closest("button, a, summary, details"));

    if (e.key === "n" || e.key === "N") {
      if (state.mode === "present") {
        e.preventDefault();
        state.notesOpen = !state.notesOpen;
        renderStage();
      }
      return;
    }

    if (e.key === "t" || e.key === "T") {
      e.preventDefault();
      state.mode = state.mode === "present" ? "read" : "present";
      renderStage();
      return;
    }

    if (e.key === "d" || e.key === "D") {
      e.preventDefault();
      setTocOpen(!state.tocOpen);
      return;
    }

    if (state.mode !== "present" || state.tocOpen) {
      return;
    }

    if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !onInteractive)) {
      e.preventDefault();
      if (state.current < total) {
        goToSlide(state.current + 1, true);
      }
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      if (state.current > 1) {
        goToSlide(state.current - 1, true);
      }
    } else if (e.key === "Home") {
      e.preventDefault();
      goToSlide(1, true);
    } else if (e.key === "End") {
      e.preventDefault();
      goToSlide(total, true);
    }
  });

  window.addEventListener("hashchange", parseHash);

  try {
    var savedTheme = localStorage.getItem("uas_metpen_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }
  } catch (e) {}

  if (!window.location.hash) {
    history.replaceState(null, "", "#1");
  }
  parseHash();
})();

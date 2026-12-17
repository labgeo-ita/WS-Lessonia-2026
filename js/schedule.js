/**
 * Workshop Schedule + Speaker Photo & Abstract Modal + Google Calendar Link
 */
(function () {
  const data = window.WORKSHOP_DATA;
  if (!data || !Array.isArray(data.schedule)) return;

  const listEl = document.getElementById("scheduleList");
  const heroGoogleCalLink = document.getElementById("heroGoogleCal");
  const visitorTzEl = document.getElementById("scheduleVisitorTz");

  // Talk & Speaker Modal elements
  const talkModal = document.getElementById("talkModal");
  const talkModalCloseX = document.getElementById("talkModalCloseX");
  const talkModalPhotoWrap = document.getElementById("talkModalPhotoWrap");
  const talkModalPhoto = document.getElementById("talkModalPhoto");
  const talkModalPhotoDual = document.getElementById("talkModalPhotoDual");
  const talkModalPhotoFallback = document.getElementById("talkModalPhotoFallback");
  const talkModalInitials = document.getElementById("talkModalInitials");
  const talkModalLabBadge = document.getElementById("talkModalLabBadge");
  const talkModalTime = document.getElementById("talkModalTime");
  const talkModalTrack = document.getElementById("talkModalTrack");
  const talkModalTitle = document.getElementById("talkModalTitle");
  const talkModalSpeaker = document.getElementById("talkModalSpeaker");
  const talkModalAffiliation = document.getElementById("talkModalAffiliation");
  const talkModalLattesWrap = document.getElementById("talkModalLattesWrap");
  const talkModalPlaceholderBadge = document.getElementById("talkModalPlaceholderBadge");
  const talkModalAbstract = document.getElementById("talkModalAbstract");
  const talkModalKeywords = document.getElementById("talkModalKeywords");
  const talkModalSlidesWrap = document.getElementById("talkModalSlidesWrap");
  const talkModalPrevBtn = document.getElementById("talkModalPrevBtn");
  const talkModalNextBtn = document.getElementById("talkModalNextBtn");

  let currentLang = "pt";
  let activeModalTalkId = null;

  const talkSequence = data.schedule.filter((item) => !item.isBreak).map((item) => item.id);

  const visitorTz = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Sao_Paulo";
    } catch (_) {
      return "America/Sao_Paulo";
    }
  })();

  function formatLocalTime(isoStr) {
    try {
      const dt = new Date(isoStr);
      if (Number.isNaN(dt.getTime())) return "";
      return new Intl.DateTimeFormat(currentLang === "pt" ? "pt-BR" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(dt);
    } catch (_) {
      return "";
    }
  }

  function toGoogleCalDate(isoStr) {
    const dt = new Date(isoStr);
    if (Number.isNaN(dt.getTime())) return "";
    return dt.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function updateGoogleCalendarLink() {
    if (!heroGoogleCalLink) return;
    const ev = data.event;
    const t = data.i18n[currentLang];
    const start = toGoogleCalDate(ev.dateISO);
    const end = toGoogleCalDate(ev.endISO);
    const title = encodeURIComponent(`WS LESSONIA ${ev.edition} — ${t.hero.subtitle}`);
    const details = encodeURIComponent(t.about.p1);
    const location = encodeURIComponent(
      `${ev.venue.room[currentLang] || ev.venue.room.pt}, ${ev.venue.address}`
    );
    heroGoogleCalLink.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`;
  }

  function updateTimezoneStrip() {
    if (!visitorTzEl) return;
    const t = data.i18n[currentLang];
    visitorTzEl.textContent = `${t.schedule.tzVisitorPrefix} ${visitorTz}`;
  }

  function labBadgeLabel(lab, item) {
    if (item && item.badgeLabel) {
      return item.badgeLabel[currentLang] || item.badgeLabel.pt || "";
    }
    if (lab === "labgeo") return "LabGeo (IEI)";
    if (lab === "labge") return "LabGE (IEE)";
    if (lab === "break") return currentLang === "pt" ? "Intervalo" : "Break";
    return currentLang === "pt" ? "Geral • ITA" : "General • ITA";
  }

  function getLattesArray(item) {
    if (Array.isArray(item.lattesLinks) && item.lattesLinks.length) {
      return item.lattesLinks;
    }
    if (item.lattesUrl) {
      return [{ label: "Lattes CV", url: item.lattesUrl }];
    }
    return [];
  }

  function getPhotoList(item) {
    if (Array.isArray(item.photoUrls)) {
      const cleaned = item.photoUrls.map((u) => (u || "").trim()).filter(Boolean);
      if (cleaned.length) return cleaned;
    }
    const single = (item.photoUrl || "").trim();
    return single ? [single] : [];
  }

  function getInitialsForName(name, fallback) {
    const parts = String(name || "")
      .replace(/\b(Prof\.|Dr\.|MSc\.)\s*/gi, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return fallback || "IT";
  }

  // ==================== TALK & SPEAKER MODAL ====================
  function renderTalkModal(item) {
    if (!talkModal || !item) return;
    const t = data.i18n[currentLang];

    const photos = getPhotoList(item);
    const alts = Array.isArray(item.photoAlts) ? item.photoAlts : [];

    if (talkModalPhotoWrap) {
      talkModalPhotoWrap.className = `talk-photo-frame ${item.lab}${
        photos.length >= 2 ? " is-dual" : ""
      }`;
    }
    if (talkModalInitials) {
      talkModalInitials.textContent = item.initials || "IT";
    }

    if (photos.length >= 2 && talkModalPhotoDual && talkModalPhoto && talkModalPhotoFallback) {
      talkModalPhoto.hidden = true;
      talkModalPhoto.removeAttribute("src");
      talkModalPhotoFallback.hidden = true;
      talkModalPhotoDual.innerHTML = "";
      talkModalPhotoDual.hidden = false;

      photos.slice(0, 2).forEach((src, i) => {
        const box = document.createElement("div");
        box.className = "talk-photo-dual-item";
        const altName = alts[i] || item.speaker || "";
        const img = document.createElement("img");
        img.src = src;
        img.alt = altName;
        img.onerror = () => {
          box.innerHTML = "";
          const span = document.createElement("span");
          span.className = "talk-photo-initials";
          span.textContent = getInitialsForName(altName, item.initials);
          box.appendChild(span);
        };
        box.appendChild(img);
        talkModalPhotoDual.appendChild(box);
      });
    } else if (photos.length === 1 && talkModalPhoto && talkModalPhotoFallback) {
      if (talkModalPhotoDual) {
        talkModalPhotoDual.hidden = true;
        talkModalPhotoDual.innerHTML = "";
      }
      talkModalPhoto.hidden = false;
      talkModalPhotoFallback.hidden = true;
      talkModalPhoto.alt = alts[0] || item.speaker || item.title[currentLang] || "";
      talkModalPhoto.onerror = () => {
        talkModalPhoto.hidden = true;
        talkModalPhotoFallback.hidden = false;
      };
      talkModalPhoto.src = photos[0];
    } else if (talkModalPhoto && talkModalPhotoFallback) {
      if (talkModalPhotoDual) {
        talkModalPhotoDual.hidden = true;
        talkModalPhotoDual.innerHTML = "";
      }
      talkModalPhoto.hidden = true;
      talkModalPhoto.removeAttribute("src");
      talkModalPhotoFallback.hidden = false;
    }

    if (talkModalLabBadge) {
      talkModalLabBadge.className = `lab-badge ${item.lab}`;
      talkModalLabBadge.textContent = labBadgeLabel(item.lab, item);
    }

    if (talkModalTime) {
      const showLocal = visitorTz !== data.event.timezone;
      const localStr = showLocal
        ? ` • ${formatLocalTime(item.startISO)}–${formatLocalTime(item.endISO)} (${visitorTz.split("/").pop().replace(/_/g, " ")})`
        : "";
      talkModalTime.textContent = `${item.startTime} – ${item.endTime} BRT${localStr}`;
    }

    if (talkModalTrack) {
      talkModalTrack.textContent = item.track[currentLang] || item.track.pt;
    }

    if (talkModalTitle) {
      talkModalTitle.textContent = item.title[currentLang] || item.title.pt;
    }

    if (talkModalSpeaker) {
      talkModalSpeaker.textContent = item.speaker || item.affiliation;
    }

    if (talkModalAffiliation) {
      talkModalAffiliation.textContent = item.affiliation || "";
    }

    if (talkModalCloseX) {
      talkModalCloseX.setAttribute("aria-label", t.talkModal.closeLabel);
    }

    if (talkModalLattesWrap) {
      talkModalLattesWrap.innerHTML = "";
      const links = getLattesArray(item);
      if (links.length) {
        links.forEach((lnk) => {
          const a = document.createElement("a");
          a.className = "btn btn-outline btn-sm";
          a.href = lnk.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = `${lnk.label} ↗`;
          talkModalLattesWrap.appendChild(a);
        });
      } else {
        const slot = document.createElement("span");
        slot.className = "slot-muted";
        slot.textContent = t.schedule.lattesSlot;
        talkModalLattesWrap.appendChild(slot);
      }
    }

    if (talkModalPlaceholderBadge) {
      talkModalPlaceholderBadge.hidden = !(item.abstractIsPlaceholder && data.event.isDraft);
    }

    if (talkModalAbstract) {
      talkModalAbstract.innerHTML = "";
      const rawText = item.abstract[currentLang] || item.abstract.pt || "";
      rawText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .forEach((paraText) => {
          const p = document.createElement("p");
          p.textContent = paraText;
          talkModalAbstract.appendChild(p);
        });
    }

    if (talkModalKeywords) {
      talkModalKeywords.innerHTML = "";
      const keywords = item.keywords[currentLang] || item.keywords.pt || [];
      keywords.forEach((kw) => {
        const span = document.createElement("span");
        span.className = "chip";
        span.textContent = kw;
        talkModalKeywords.appendChild(span);
      });
    }

    if (talkModalSlidesWrap) {
      talkModalSlidesWrap.innerHTML = "";
      if (item.slidesUrl) {
        const slidesA = document.createElement("a");
        slidesA.className = "btn btn-outline btn-sm";
        slidesA.href = item.slidesUrl;
        slidesA.target = "_blank";
        slidesA.rel = "noopener noreferrer";
        slidesA.textContent = "Slides (PDF)";
        talkModalSlidesWrap.appendChild(slidesA);
      } else {
        const slot = document.createElement("span");
        slot.className = "slot-muted";
        slot.textContent = t.schedule.slidesSlot;
        talkModalSlidesWrap.appendChild(slot);
      }
    }

    const idx = talkSequence.indexOf(item.id);
    if (talkModalPrevBtn) talkModalPrevBtn.disabled = idx <= 0;
    if (talkModalNextBtn) talkModalNextBtn.disabled = idx < 0 || idx >= talkSequence.length - 1;
  }

  function openTalkModal(talkId) {
    const item = data.schedule.find((entry) => entry.id === talkId && !entry.isBreak);
    if (!item || !talkModal) return;
    activeModalTalkId = item.id;
    renderTalkModal(item);
    talkModal.hidden = false;
    talkModalCloseX?.focus();
  }

  function closeTalkModal() {
    if (!talkModal) return;
    talkModal.hidden = true;
    activeModalTalkId = null;
  }

  talkModalCloseX?.addEventListener("click", closeTalkModal);
  talkModal?.addEventListener("click", (e) => {
    if (e.target === talkModal) closeTalkModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && talkModal && !talkModal.hidden) {
      closeTalkModal();
    }
  });

  talkModalPrevBtn?.addEventListener("click", () => {
    const idx = talkSequence.indexOf(activeModalTalkId);
    if (idx > 0) openTalkModal(talkSequence[idx - 1]);
  });

  talkModalNextBtn?.addEventListener("click", () => {
    const idx = talkSequence.indexOf(activeModalTalkId);
    if (idx >= 0 && idx < talkSequence.length - 1) {
      openTalkModal(talkSequence[idx + 1]);
    }
  });

  // ==================== SCHEDULE LIST RENDERING ====================
  function renderSchedule() {
    if (!listEl) return;
    const t = data.i18n[currentLang];
    listEl.innerHTML = "";

    const showLocalTz = visitorTz !== data.event.timezone;

    data.schedule.forEach((item) => {
      const card = document.createElement("article");
      card.className = `schedule-card${item.isBreak ? " is-break" : ""}`;
      card.id = `schedule-item-${item.id}`;

      const row = document.createElement("div");
      row.className = "schedule-row";

      // 1. Time column
      const timeDiv = document.createElement("div");
      timeDiv.className = "schedule-time";
      const timeBrt = document.createElement("span");
      timeBrt.className = "time-brt";
      timeBrt.textContent = `${item.startTime} – ${item.endTime}`;
      timeDiv.appendChild(timeBrt);

      if (showLocalTz) {
        const localSpan = document.createElement("span");
        localSpan.className = "time-local";
        localSpan.textContent = `${formatLocalTime(item.startISO)}–${formatLocalTime(item.endISO)} (${visitorTz.split("/").pop().replace(/_/g, " ")})`;
        timeDiv.appendChild(localSpan);
      }

      // 2. Avatar column
      const photos = getPhotoList(item);
      const alts = Array.isArray(item.photoAlts) ? item.photoAlts : [];
      let avatarEl;

      if (photos.length >= 2) {
        avatarEl = document.createElement("div");
        avatarEl.className = "schedule-avatar-stack";
        photos.slice(0, 2).forEach((src, i) => {
          const sub = document.createElement("div");
          sub.className = `stack-avatar ${item.lab}`;
          const altName = alts[i] || item.speaker || "";
          const img = document.createElement("img");
          img.src = src;
          img.alt = altName;
          img.loading = "lazy";
          img.onerror = () => {
            sub.textContent = getInitialsForName(altName, item.initials);
          };
          sub.appendChild(img);
          avatarEl.appendChild(sub);
        });
      } else {
        avatarEl = document.createElement("div");
        avatarEl.className = `schedule-avatar ${item.lab}`;
        if (photos.length === 1) {
          const img = document.createElement("img");
          img.src = photos[0];
          img.alt = alts[0] || item.speaker || "";
          img.loading = "lazy";
          img.onerror = () => {
            avatarEl.textContent = item.initials || "IT";
          };
          avatarEl.appendChild(img);
        } else {
          avatarEl.textContent = item.initials || "IT";
        }
      }

      // 3. Main text column
      const mainDiv = document.createElement("div");
      mainDiv.className = "schedule-main";

      const headDiv = document.createElement("div");
      headDiv.className = "schedule-main-head";

      const labBadge = document.createElement("span");
      labBadge.className = `lab-badge ${item.lab}`;
      labBadge.textContent = labBadgeLabel(item.lab, item);
      headDiv.appendChild(labBadge);

      const trackSpan = document.createElement("span");
      trackSpan.className = "track-tag";
      trackSpan.textContent = item.track[currentLang] || item.track.pt;
      headDiv.appendChild(trackSpan);

      if (item.abstractIsPlaceholder && data.event.isDraft) {
        const ph = document.createElement("span");
        ph.className = "placeholder-tag";
        ph.textContent = t.schedule.placeholderBadge;
        headDiv.appendChild(ph);
      }

      mainDiv.appendChild(headDiv);

      if (item.isBreak) {
        const h3 = document.createElement("h3");
        h3.className = "schedule-title-static";
        h3.textContent = item.title[currentLang] || item.title.pt;
        mainDiv.appendChild(h3);
      } else {
        const titleBtn = document.createElement("button");
        titleBtn.type = "button";
        titleBtn.className = "schedule-title-btn";
        titleBtn.textContent = item.title[currentLang] || item.title.pt;
        titleBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openTalkModal(item.id);
        });
        mainDiv.appendChild(titleBtn);
      }

      const speakerText = item.speaker || item.affiliation || "";
      const lattesLinks = getLattesArray(item);

      if (speakerText || lattesLinks.length) {
        const speakerRow = document.createElement("div");
        speakerRow.className = "schedule-speaker-row";

        if (speakerText) {
          const speakerSpan = document.createElement("span");
          speakerSpan.className = "schedule-speaker";
          speakerSpan.textContent = speakerText;
          speakerRow.appendChild(speakerSpan);
        }

        if (lattesLinks.length) {
          const linksWrap = document.createElement("div");
          linksWrap.className = "schedule-inline-links";
          lattesLinks.forEach((lnk) => {
            const a = document.createElement("a");
            a.className = "lattes-chip";
            a.href = lnk.url;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = lnk.label;
            a.addEventListener("click", (e) => e.stopPropagation());
            linksWrap.appendChild(a);
          });
          speakerRow.appendChild(linksWrap);
        }

        mainDiv.appendChild(speakerRow);
      }

      row.appendChild(timeDiv);
      row.appendChild(avatarEl);
      row.appendChild(mainDiv);

      // 4. Open modal cue
      if (!item.isBreak) {
        const cueSpan = document.createElement("span");
        cueSpan.className = "schedule-open-cue";
        cueSpan.textContent = t.talkModal.openHint;
        row.appendChild(cueSpan);

        card.addEventListener("click", (e) => {
          if (e.target.closest("a, button")) return;
          openTalkModal(item.id);
        });
      }

      card.appendChild(row);
      listEl.appendChild(card);
    });
  }

  updateTimezoneStrip();
  updateGoogleCalendarLink();
  renderSchedule();

  window.ScheduleAPI = {
    updateLanguage(lang) {
      currentLang = lang;
      updateTimezoneStrip();
      updateGoogleCalendarLink();
      renderSchedule();

      if (activeModalTalkId && talkModal && !talkModal.hidden) {
        const currentItem = data.schedule.find((entry) => entry.id === activeModalTalkId);
        if (currentItem) renderTalkModal(currentItem);
      }
    },
    openTalkModal,
  };
})();

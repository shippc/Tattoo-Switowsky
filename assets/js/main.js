(function () {
  "use strict";

  const core = window.StudioCore;
  if (!core) return;

  document.documentElement.classList.add("js");
  const config = window.STUDIO_CONFIG || {};
  const studioName = core.cleanText(config.name, 80) || "Switowsky";
  const phone = core.normalizeWhatsAppNumber(config.whatsappNumber);

  document.querySelectorAll("[data-studio-name]").forEach((element) => {
    element.textContent = studioName;
  });
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
  const brand = document.querySelector(".brand");
  if (brand) brand.setAttribute("aria-label", "Studio Tattoo " + studioName + ", início");
  if (document.querySelector(".hero")) document.title = studioName + " — Studio Tattoo";

  const city = core.cleanText(config.city, 100);
  const cityElement = document.querySelector("[data-studio-city]");
  if (city && cityElement) {
    cityElement.textContent = city;
    cityElement.hidden = false;
  }
  const instagram = core.safeInstagramUrl(config.instagramUrl);
  const instagramLink = document.querySelector("[data-instagram]");
  if (instagram && instagramLink) {
    instagramLink.href = instagram;
    instagramLink.hidden = false;
  }

  const whatsappFloat = document.getElementById("whatsapp-float");
  if (phone && whatsappFloat) {
    const greeting = "Olá, " + studioName + "! Gostaria de conversar sobre uma tatuagem.";
    whatsappFloat.href = core.createWhatsAppUrl(phone, greeting);
    whatsappFloat.target = "_blank";
    whatsappFloat.rel = "noopener noreferrer";
    whatsappFloat.removeAttribute("data-booking");
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]:not([data-booking])')) : [];
  const mobileNavigation = window.matchMedia("(max-width: 52rem)");

  function setMenu(open, returnFocus = false) {
    if (!menuToggle || !nav) return;
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    if (returnFocus) menuToggle.focus();
  }

  menuToggle?.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });
  nav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("click", (event) => {
    if (nav && menuToggle && !nav.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") setMenu(false, true);
  });
  mobileNavigation.addEventListener("change", () => setMenu(false));

  const sections = navLinks.map((link) => ({
    link,
    section: document.getElementById(link.getAttribute("href").slice(1)),
  })).filter((item) => item.section);
  let scrollScheduled = false;
  function updateNavigation() {
    const offset = (document.querySelector(".site-header")?.offsetHeight || 70) + 32;
    let current = null;
    for (const item of sections) {
      if (item.section.getBoundingClientRect().top <= offset) current = item.link;
    }
    for (const { link } of sections) {
      if (link === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  window.addEventListener("scroll", () => {
    if (scrollScheduled) return;
    scrollScheduled = true;
    window.requestAnimationFrame(() => {
      updateNavigation();
      scrollScheduled = false;
    });
  }, { passive: true });
  window.addEventListener("resize", updateNavigation);
  updateNavigation();

  const galleryDialog = document.getElementById("gallery-dialog");
  const bookingDialog = document.getElementById("booking-dialog");
  const cards = Array.from(document.querySelectorAll(".gallery-card"));
  const filters = Array.from(document.querySelectorAll("[data-filter]"));
  const galleryStatus = document.getElementById("gallery-status");
  let visibleCards = cards.slice();
  let galleryIndex = 0;
  let lastGalleryTrigger = null;
  let lastBookingTrigger = null;

  function openDialog(dialog) {
    if (!dialog || typeof dialog.showModal !== "function") return false;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add("dialog-open");
    return true;
  }

  function closeDialog(dialog) {
    if (dialog?.open) dialog.close();
  }

  function syncDialogScroll() {
    document.body.classList.toggle("dialog-open", Boolean(galleryDialog?.open || bookingDialog?.open));
  }

  for (const dialog of [galleryDialog, bookingDialog]) {
    if (!dialog) continue;
    dialog.querySelector("[data-close-dialog]")?.addEventListener("click", () => closeDialog(dialog));
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
          closeDialog(dialog);
        }
      }
    });
    dialog.addEventListener("close", syncDialogScroll);
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      visibleCards = cards.filter((card) => filter === "all" || card.dataset.style === filter);
      cards.forEach((card) => { card.hidden = !visibleCards.includes(card); });
      filters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      if (galleryStatus) {
        galleryStatus.textContent = visibleCards.length + (visibleCards.length === 1 ? " referência exibida." : " referências exibidas.");
      }
    });
  });

  function renderGallery() {
    const card = visibleCards[galleryIndex];
    if (!card || !galleryDialog) return;
    const link = card.querySelector("[data-gallery-link]");
    const image = card.querySelector("img");
    const target = document.getElementById("lightbox-image");
    target.src = link.href;
    target.alt = image.alt;
    document.getElementById("lightbox-title").textContent = card.dataset.title;
    document.getElementById("lightbox-style").textContent = card.dataset.styleLabel;
    document.getElementById("lightbox-description").textContent = card.dataset.description;
    document.getElementById("lightbox-count").textContent = (galleryIndex + 1) + " / " + visibleCards.length;
    document.getElementById("lightbox-prev").disabled = visibleCards.length < 2;
    document.getElementById("lightbox-next").disabled = visibleCards.length < 2;
  }

  function moveGallery(direction) {
    if (visibleCards.length < 2) return;
    galleryIndex = (galleryIndex + direction + visibleCards.length) % visibleCards.length;
    renderGallery();
  }

  cards.forEach((card) => {
    const link = card.querySelector("[data-gallery-link]");
    link?.addEventListener("click", (event) => {
      if (!galleryDialog || typeof galleryDialog.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      lastGalleryTrigger = link;
      galleryIndex = visibleCards.indexOf(card);
      if (galleryIndex < 0) return;
      renderGallery();
      openDialog(galleryDialog);
    });
  });
  document.getElementById("lightbox-prev")?.addEventListener("click", () => moveGallery(-1));
  document.getElementById("lightbox-next")?.addEventListener("click", () => moveGallery(1));
  galleryDialog?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveGallery(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  galleryDialog?.addEventListener("close", () => {
    if (!bookingDialog?.open) lastGalleryTrigger?.focus();
  });

  const form = document.getElementById("booking-form");
  const notice = document.getElementById("config-notice");
  const sendButton = document.getElementById("send-booking");
  const status = document.getElementById("form-status");
  const fallback = document.getElementById("copy-fallback");
  const retry = document.getElementById("whatsapp-retry");
  if (notice) notice.hidden = Boolean(phone);
  if (sendButton) sendButton.hidden = !phone;

  function openBooking(trigger, style) {
    if (!bookingDialog || typeof bookingDialog.showModal !== "function") return false;
    const origin = trigger || document.activeElement;
    lastBookingTrigger = mobileNavigation.matches && nav?.contains(origin) ? menuToggle : origin;
    if (form) form.elements.style.value = style || "Ainda não decidi";
    if (status) status.textContent = "";
    if (fallback) fallback.hidden = true;
    if (retry) retry.hidden = true;
    setMenu(false);
    return openDialog(bookingDialog);
  }

  document.querySelectorAll("[data-booking]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (openBooking(trigger)) event.preventDefault();
    });
  });

  document.getElementById("lightbox-book")?.addEventListener("click", () => {
    const style = visibleCards[galleryIndex]?.dataset.styleLabel;
    closeDialog(galleryDialog);
    openBooking(lastGalleryTrigger, style);
  });
  bookingDialog?.addEventListener("close", () => {
    if (!galleryDialog?.open && lastBookingTrigger?.isConnected) lastBookingTrigger.focus();
  });

  function getValidBrief() {
    if (!form) return "";
    for (const name of ["name", "placement", "idea"]) {
      const field = form.elements[name];
      field.setCustomValidity(field.value.trim() ? "" : "Preencha este campo.");
    }
    if (!form.reportValidity()) return "";
    return core.createBrief(Object.fromEntries(new FormData(form).entries()), studioName);
  }

  form?.addEventListener("input", (event) => {
    if (typeof event.target.setCustomValidity === "function") event.target.setCustomValidity("");
    if (status) status.textContent = "";
    if (fallback) fallback.hidden = true;
    if (retry) retry.hidden = true;
  });
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const brief = getValidBrief();
    if (!brief || !phone) return;
    const url = core.createWhatsAppUrl(phone, brief);
    if (!url || !retry) return;
    retry.href = url;
    retry.hidden = false;
    if (status) status.textContent = "Revise a mensagem no WhatsApp antes de enviá-la.";
    retry.click();
  });

  document.getElementById("copy-brief")?.addEventListener("click", async () => {
    const brief = getValidBrief();
    if (!brief) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard indisponível");
      await navigator.clipboard.writeText(brief);
      if (status) status.textContent = "Resumo copiado.";
      if (fallback) fallback.hidden = true;
    } catch {
      if (!fallback) return;
      fallback.value = brief;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      if (status) status.textContent = "Selecione e copie o resumo abaixo.";
    }
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get("agendar") === "1" && bookingDialog) {
    openBooking(document.querySelector(".hero [data-booking]"));
    params.delete("agendar");
    try {
      const query = params.toString();
      window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : "") + window.location.hash);
    } catch {
      // A página continua funcional quando o histórico não está disponível.
    }
  }
})();

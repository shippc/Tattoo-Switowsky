(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.StudioCore = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function normalizeWhatsAppNumber(value) {
    if (typeof value !== "string" || !/^[+\d\s().-]+$/.test(value.trim())) return "";
    const digits = value.replace(/\D/g, "");
    if (!/^[1-9]\d{9,14}$/.test(digits) || /^(\d)\1+$/.test(digits)) return "";
    if (digits.startsWith("55") && ![12, 13].includes(digits.length)) return "";
    return digits;
  }

  function cleanText(value, maxLength) {
    return String(value ?? "")
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
      .trim()
      .slice(0, maxLength);
  }

  function createBrief(values, studioName) {
    return [
      "Olá, " + (cleanText(studioName, 80) || "equipe do estúdio") + "! Gostaria de consultar um horário.",
      "",
      "Nome: " + cleanText(values.name, 80),
      "Estilo: " + cleanText(values.style, 60),
      "Região: " + cleanText(values.placement, 100),
      "Tamanho: " + cleanText(values.size, 60),
      "Ideia: " + cleanText(values.idea, 1000),
    ].join("\n");
  }

  function createWhatsAppUrl(number, message) {
    const digits = normalizeWhatsAppNumber(number);
    if (!digits) return "";
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
  }

  function safeInstagramUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" || !["instagram.com", "www.instagram.com"].includes(url.hostname)) return "";
      if (url.username || url.password || url.port || url.pathname === "/") return "";
      return url.href;
    } catch {
      return "";
    }
  }

  return { normalizeWhatsAppNumber, cleanText, createBrief, createWhatsAppUrl, safeInstagramUrl };
});

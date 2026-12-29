const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../assets/js/core.js");

test("normaliza números internacionais e brasileiros", () => {
  assert.equal(core.normalizeWhatsAppNumber("+55 (27) 98888-1234"), "5527988881234");
  assert.equal(core.normalizeWhatsAppNumber("+1 212 555 0123"), "12125550123");
});

test("rejeita números vazios, incompletos ou inválidos", () => {
  for (const value of ["", null, "abc", "123", "00000000000", "55119999", "55abc27988881234"]) {
    assert.equal(core.normalizeWhatsAppNumber(value), "");
  }
});

test("monta o resumo com campos limpos e limitados", () => {
  const brief = core.createBrief({
    name: "  Ana  ",
    style: "Fine line",
    placement: "Antebraço",
    size: "Até 5 cm",
    idea: "Folha\u0000 botânica",
  }, "Switowsky");
  assert.match(brief, /Olá, Switowsky!/);
  assert.match(brief, /Nome: Ana/);
  assert.match(brief, /Ideia: Folha botânica/);
  assert.equal(core.cleanText("abcdef", 3), "abc");
});

test("codifica a mensagem para WhatsApp e não cria link sem número", () => {
  const url = new URL(core.createWhatsAppUrl("+55 (27) 98888-1234", "Olá!\nTatuagem & arte"));
  assert.equal(url.hostname, "wa.me");
  assert.equal(url.pathname, "/5527988881234");
  assert.equal(url.searchParams.get("text"), "Olá!\nTatuagem & arte");
  assert.equal(core.createWhatsAppUrl("", "Olá"), "");
});

test("aceita apenas links HTTPS de perfis do Instagram", () => {
  assert.equal(core.safeInstagramUrl("https://www.instagram.com/studio.exemplo/"), "https://www.instagram.com/studio.exemplo/");
  for (const url of ["", "javascript:alert(1)", "https://instagram.com.evil.test/a", "http://instagram.com/a", "https://user@instagram.com/a"]) {
    assert.equal(core.safeInstagramUrl(url), "");
  }
});

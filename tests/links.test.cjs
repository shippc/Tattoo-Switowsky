const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const pages = ["index.html", ...fs.readdirSync(path.join(root, "blog")).filter((file) => file.endsWith(".html")).map((file) => "blog/" + file)];

test("páginas, recursos e âncoras locais existem", () => {
  for (const page of pages) {
    const filename = path.join(root, page);
    const html = fs.readFileSync(filename, "utf8");
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const target = match[1].replace(/&amp;/g, "&");
      if (/^(?:https?:|mailto:|tel:|data:)/i.test(target)) continue;
      const [beforeHash, hash] = target.split("#");
      const localPath = beforeHash.split("?")[0];
      const destination = localPath ? path.resolve(path.dirname(filename), localPath) : filename;
      assert.ok(destination.startsWith(root + path.sep), page + ": caminho fora do projeto " + target);
      assert.ok(fs.existsSync(destination), page + ": recurso ausente " + target);
      if (hash && destination.endsWith(".html")) {
        const destinationHtml = fs.readFileSync(destination, "utf8");
        assert.ok(destinationHtml.includes('id="' + hash + '"'), page + ": âncora ausente " + target);
      }
    }
  }
});

test("imagens responsivas da galeria existem", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const match of html.matchAll(/\bsrcset="([^"]+)"/g)) {
    for (const candidate of match[1].split(",")) {
      const file = candidate.trim().split(/\s+/)[0];
      assert.ok(fs.existsSync(path.join(root, file)), "Imagem ausente: " + file);
    }
  }
});

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");

test("assets visuais otimizados, ícone e imagem OG existem", () => {
  const expectedPublicImages = [
    "ilustracao-classicos.webp",
    "og-beta.jpg",
    "passo-1.png",
    "passo-2.png",
    "passo-3.png",
    "passo-4.png",
  ];
  for (const file of expectedPublicImages) {
    const fullPath = path.join(root, "public", "images", file);
    assert.equal(fs.existsSync(fullPath), true, `Arquivo ausente: ${file}`);
  }
  assert.equal(
    fs.existsSync(path.join(root, "src", "app", "icon.png")),
    true,
    "Ícone do app (src/app/icon.png) ausente",
  );
});

test("links oficiais do fluxo direto do beta estão configurados corretamente", () => {
  const content = fs.readFileSync(
    path.join(root, "src", "lib", "betaLinks.ts"),
    "utf8",
  );
  assert.match(
    content,
    /https:\/\/groups\.google\.com\/g\/ipebook-testadores\?hl=pt-BR/,
  );
  assert.match(
    content,
    /https:\/\/play\.google\.com\/apps\/testing\/com\.ipebook\.app\?hl=pt-BR/,
  );
  assert.match(
    content,
    /https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.ipebook\.app&hl=pt-BR/,
  );
});

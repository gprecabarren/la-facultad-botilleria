import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const output = new URL("../dist/", import.meta.url);
const home = await readFile(new URL("index.html", output), "utf8");

test("the homepage links to both branch photos and their structured data", async () => {
  const json = home.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert.ok(json);
  const business = JSON.parse(json[1])["@graph"];

  for (const [id, address] of [["freire", "Freire 1298"], ["orompello", "Orompello 616"]]) {
    const store = business.find((entry) => entry["@id"].endsWith(`#${id}`));
    assert.equal(store.address.streetAddress, address);
    assert.equal(new URL(store.hasMap).searchParams.get("query"), `${address}, Concepción, Chile`);

    const imagePath = new URL(store.image).pathname;
    const card = home.match(new RegExp(`<article[^>]+id="${id}"[^>]*>(.*?)</article>`, "s"));
    assert.ok(card?.[1].includes(imagePath));
    assert.ok(card[1].includes(`alt="Fachada de La Facultad Botillería en ${address}, Concepción"`));
    assert.ok(home.includes(`class="footer-map-card__photo" href="#${id}"`));
    assert.ok((await stat(new URL(imagePath.slice(1), output))).size > 0);
  }
  assert.equal(business.filter((entry) => entry.openingHoursSpecification).length, 1);
  assert.doesNotMatch(home, /Foto de Orompello próximamente/);
});

test("the export preserves public navigation and metadata", async () => {
  for (const section of ["delivery", "productos", "sucursales", "preguntas"]) {
    assert.ok(home.includes(`href="#${section}"`));
    assert.ok(home.includes(`id="${section}"`));
  }

  assert.match(home, /<title>La Facultad \(Bodegón\) \| Botillería 24 horas en Concepción<\/title>/);
  assert.equal([...home.matchAll(/<h1\b/g)].length, 1);
  assert.match(home, /<link rel="canonical" href="https:\/\/lafacultadbotilleria\.cl\/"/);
  assert.match(home, /name="google-site-verification"/);
  assert.match(home, /<button[^>]+delivery-card--rappi[^>]+disabled/);
  assert.ok((await stat(new URL("images/favicon-192.png", output))).size > 0);

  const privacy = await readFile(new URL("privacy.html", output), "utf8");
  assert.match(privacy, /<h1>Política de privacidad y cookies<\/h1>/);
});

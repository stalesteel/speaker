// Kjør: node parse.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

// 1) All JavaScript i index.html må være gyldig
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach(s => new Function(s));

// 2) Hent ut innlesingsfunksjonene
const code = html.match(/const LET=[^\n]*\n[\s\S]*?(?=\nfunction dupes)/);
assert(code, 'Fant ikke parse-koden i index.html');
const { parse } = new Function(code[0] + '\nreturn {parse};')();

let n = 0;
const t = (navn, tekst, forventet) => {
  const r = parse(tekst).map(p => [p.n, p.name, p.c]);
  assert.deepStrictEqual(r, forventet, navn);
  n++;
};

t('Live Text fra bandyforbundet.no',
`5
Melani Gjorgievski
7
Ingrid Helene Teige Bruseth (C)
88
Olivia Kathleen Klommestein`,
[[5, 'Melani Gjorgievski', false], [7, 'Ingrid Helene Teige Bruseth', true], [88, 'Olivia Kathleen Klommestein', false]]);

t('Ubeskåret med statistikk, målvakt og støtteapparat',
`Spillere G A P PIM
5 Melani Gjorgievski 0 0 0 0
Målvakt SA GA SV%
88 Olivia Kathleen Klommestein 25 8 68%
Støtteapparat
Pia Morønning Fossum Trener`,
[[5, 'Melani Gjorgievski', false], [88, 'Olivia Kathleen Klommestein', false]]);

t('MinBandy-format',
`7
BRUSETH, Ingrid Helene Teige
19
STOKKER-MADAR, Norah Olivia`,
[[7, 'Ingrid Helene Teige Bruseth', false], [19, 'Norah Olivia Stokker-Madar', false]]);

t('Google Lens (Android): alle nummer først, så alle navn',
`5
7
88
Melani Gjorgievski
Ingrid Helene Teige Bruseth (C)
Olivia Kathleen Klommestein`,
[[5, 'Melani Gjorgievski', false], [7, 'Ingrid Helene Teige Bruseth', true], [88, 'Olivia Kathleen Klommestein', false]]);

t('Tom tekst', '', []);

console.log(`OK – ${n} tester passerte`);

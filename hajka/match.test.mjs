import test from "node:test";
import assert from "node:assert/strict";
import { matches, isSkip, isAnswer } from "../static/hajka/match.js";
const A = ["Ivo Andrić", "Andrić"];
test("prihvata varijante", () => {
  for (const s of ["Ivo Andrić.", "andric", "Mislim da je Andrić", "Ivo Andrič", "Ivo Andrića", "i vo andrić"]) assert.ok(matches(s, A), s);
});
test("odbija pogrešno", () => {
  for (const s of ["", "Ivo", "Meša Selimović", "Andrej", "Andrija", "Branko Ćopić"]) assert.ok(!matches(s, A), s);
});
test("brojevi su tačni", () => { assert.ok(matches("godine 1984", ["1984"])); assert.ok(!matches("1985", ["1984"])); });
test("poštapalice nisu odgovor", () => {
  for (const s of ["", "Hmm...", "Mmm, ovaj", "Hvala."]) assert.ok(!isAnswer(s), s);
  for (const s of ["Meša", "Ovaj, Andrić", "1984"]) assert.ok(isAnswer(s), s);
});
test("dalje", () => { assert.ok(isSkip("Dalje!")); assert.ok(!isSkip("daljina")); });

import { QUESTIONS, accepted } from "../static/hajka/questions.js";
test("pitanje ne priznaje odgovore drugih pitanja iz iste kategorije", () => {
  for (const q of QUESTIONS) for (const other of QUESTIONS.filter(o => o.category === q.category))
    assert.equal(matches(other.answer, accepted(q)), q === other, `${q.answer} / ${other.answer}`);
});
test("godina olimpijade", () => {
  const year = accepted(QUESTIONS.find(q => q.answer === "1984."));
  for (const s of ["1984. godine", "hiljadu devetsto osamdeset četvrte", "Osamdeset četvrta", "84."]) assert.ok(matches(s, year), s);
  for (const s of ["1988.", "osamdeset treće", "osamdeset pete", "osamdeset šeste", "osamdeset osme", "osamdeset"]) assert.ok(!matches(s, year), s);
});

import { verdict } from "../static/hajka/questions.js";
test("svaki rezultat ima poruku", () => {
  for (let score = 0; score <= QUESTIONS.length; score++) assert.ok(verdict(score)?.title, String(score));
  assert.match(verdict(10).title, /desetku/); assert.equal(verdict(9).title, "Svaka čast!"); assert.notEqual(verdict(8).title, "Svaka čast!");
});

import { portion } from "../static/hajka/portion.js";
test("samo četiri porcije", () => {
  const cevapi = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(score => portion(score).split('class="cevap"').length - 1);
  assert.deepEqual(cevapi, [1, 1, 1, 1, 1, 5, 5, 7, 7, 7, 10]);
});

import { CATEGORIES, pickQuestions } from "../static/hajka/questions.js";
test("partija ima po jedno pitanje iz svake kategorije", () => {
  assert.equal(Object.keys(CATEGORIES).length, 10);
  assert.equal(new Set(QUESTIONS.map(q => q.question)).size, QUESTIONS.length);
  for (const list of Object.values(CATEGORIES)) assert.ok(list.length >= 10);
  for (let i = 0; i < 200; i++) assert.equal(new Set(pickQuestions().map(q => q.category)).size, 10);
  for (const name of Object.keys(CATEGORIES)) {
    const game = pickQuestions(name);
    assert.equal(new Set(game.map(q => q.question)).size, 10);
    assert.ok(game.every(q => q.category === name));
  }
});
test("pitanja se ne ponavljaju dok ima nepostavljenih", () => {
  const seen = [];
  const play = category => { const game = pickQuestions(category, seen).map(q => q.question); seen.push(...game); return game; };
  const games = Array.from({ length: 10 }, () => play());
  assert.equal(new Set(games.flat()).size, 100);
  for (let i = 0; i < 50; i++) {  // i kad se sve potroši, nema ponavljanja iz prethodne partije
    const previous = new Set(seen.slice(-10));
    assert.ok(play().every(q => !previous.has(q)));
  }
  const bosnia = Object.keys(CATEGORIES)[0], skipped = CATEGORIES[bosnia][10].question;
  const others = CATEGORIES[bosnia].slice(0, 10).map(q => q.question);
  assert.ok(pickQuestions(bosnia, others).some(q => q.question === skipped));
});

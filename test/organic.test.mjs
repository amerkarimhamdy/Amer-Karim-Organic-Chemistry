import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const O = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the four series on the course sheet", () => {
  assert.equal(O.series('alkane').general, 'CnH2n+2');
  assert.equal(O.series('alkene').general, 'CnH2n');
  assert.equal(O.series('alkyne').general, 'CnH2n-2');
  assert.equal(O.series('alcohol').general, 'CnH2n+1OH');
  assert.equal(O.series('ALKANE').nameAr, 'ألكان', "the key is case-insensitive");
  assert.throws(() => O.series('ester'), /مش في الجدول/);
});

test("the molecular formulas of the members", () => {
  assert.equal(O.formula('alkane', 1), 'CH4');
  assert.equal(O.formula('alkane', 4), 'C4H10');
  assert.equal(O.formula('alkene', 2), 'C2H4');
  assert.equal(O.formula('alkene', 4), 'C4H8');
  assert.equal(O.formula('alkyne', 2), 'C2H2');
  assert.equal(O.formula('alkyne', 3), 'C3H4');
  assert.equal(O.formula('alcohol', 2), 'C2H5OH');
  assert.throws(() => O.formula('alkene', 1), /ذرتين كربون/);
  assert.throws(() => O.formula('alkane', 0), /من 1 وطالع/);
});

test("the molar masses follow the formula", () => {
  close(O.molarMass('CH4'), 16, 1e-12, "methane");
  close(O.molarMass('C2H4'), 28, 1e-12, "ethene");
  close(O.molarMass('C2H5OH'), 46, 1e-12, "ethanol");
  close(O.molarMass('C4H10'), 58, 1e-12, "butane");
  assert.throws(() => O.molarMass('C2H6S'), /C و H و O/);
});

test("burning a member of a series", () => {
  const methane = O.combustion('CH4');
  close(methane.oxygenMoles, 2, 1e-12, "methane needs two moles of oxygen");
  close(methane.co2Moles, 1, 1e-12, "and gives one of carbon dioxide");
  close(methane.waterMoles, 2, 1e-12, "and two of water");
  const ethanol = O.combustion('C2H5OH');
  close(ethanol.oxygenMoles, 3, 1e-12, "ethanol brings its own oxygen so it needs less");
  assert.throws(() => O.combustion('H2O'), /يحتوي كربون/);
});

test("the isomer counts the course asks for", () => {
  assert.equal(O.alkaneIsomers(1), 1);
  assert.equal(O.alkaneIsomers(4), 2, "butane has two");
  assert.equal(O.alkaneIsomers(5), 3, "pentane has three");
  assert.equal(O.alkaneIsomers(6), 5, "hexane has five");
  assert.throws(() => O.alkaneIsomers(9), /من 1 إلى 8/);
});

test("the next member up the series", () => {
  assert.equal(O.nextMember('alkane', 1), 'C2H6');
  assert.equal(O.nextMember('alcohol', 1), 'C2H5OH');
});

test("the list the page fills its menu from", () => {
  const all = O.list();
  assert.equal(all.length, 4);
  assert.ok(all.every(s => s.nameAr && s.general && s.example));
  all[0].nameAr = 'tampered';
  assert.notEqual(O.series('alkane').nameAr, 'tampered');
});
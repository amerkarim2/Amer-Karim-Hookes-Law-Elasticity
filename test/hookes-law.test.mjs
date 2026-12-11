import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const H = require("../lib.js");

const near = (got, want, tol, msg) => assert.ok(Math.abs(got - want) <= tol, `${msg || ""} got ${got}, wanted ${want} ± ${tol}`);

test("the spring constant from a force and an extension", () => {
  const r = H.springConstant(10, 0.2);
  assert.equal(r.ok, true);
  assert.equal(r.k, 50);
  assert.equal(r.pe, 1, "half k x squared");
  assert.equal(r.work, 1, "half F x, the same number");
});

test("a zero extension is refused, because k = F / x", () => {
  const r = H.springConstant(10, 0);
  assert.equal(r.ok, false);
  assert.match(r.reason, /cannot be zero/);
  assert.equal(H.springConstant(NaN, 1).ok, false);
});

test("the extension a force causes", () => {
  const r = H.extension(50, 10);
  assert.equal(r.ok, true);
  assert.equal(r.x, 0.2);
  assert.equal(r.pe, 1);
  assert.equal(H.extension(0, 10).ok, false, "a spring constant of zero is refused");
  assert.equal(H.extension(-5, 10).ok, false);
});

test("springs side by side and end to end", () => {
  const r = H.springs([50, 50]);
  assert.equal(r.parallel, 100);
  assert.equal(r.series, 25);
  const three = H.springs([100, 100, 100]);
  assert.equal(three.parallel, 300);
  near(three.series, 100 / 3, 1e-9);
  assert.equal(H.springs([50, 0]).ok, false, "a zero spring constant is refused");
  assert.equal(H.springs([]).ok, false, "no springs at all is refused, not infinity");
});

test("two springs with a load on each arrangement", () => {
  const r = H.system(50, 50, 10);
  assert.equal(r.par, 100);
  assert.equal(r.ser, 25);
  assert.equal(r.xPar, 0.1, "stiffer means less extension for the same load");
  assert.equal(r.xSer, 0.4);
  near(r.pePar, 0.5, 1e-12);
  near(r.peSer, 2, 1e-12);
  assert.equal(H.system(50, 0, 10).ok, false);
});

test("a wire: stress, strain and Young modulus", () => {
  const r = H.wire(100, 2, 2000, 1);
  assert.equal(r.ok, true);
  near(r.area, Math.PI, 1e-9, "2 mm across is pi mm squared");
  near(r.stress, 100 / Math.PI, 1e-9);
  assert.equal(r.strain, 0.0005);
  near(r.E_GPa, 100 / Math.PI / 0.0005 / 1000, 1e-9);
  near(r.checkE, r.E_GPa, 1e-9, "the two routes to E agree");
  assert.equal(r.stiffness, 100, "F over extension");
});

test("the wire card refuses impossible measurements", () => {
  assert.equal(H.wire(100, 0, 2000, 1).ok, false);
  assert.equal(H.wire(100, 2, 0, 1).ok, false);
  assert.equal(H.wire(100, 2, 2000, 0).ok, false);
  assert.match(H.wire(100, 2, 2000, -1).reason, /positive/);
});

test("work done stretching a spring between two extensions", () => {
  near(H.workBetween(50, 0.1, 0.3).work, 2, 1e-12, "half k (x2^2 - x1^2)");
  near(H.workBetween(50, 0, 0.2).work, 1, 1e-12);
  near(H.workBetween(50, 0.3, 0.1).work, -2, 1e-12, "letting it back gives energy back");
  assert.equal(H.workBetween(0, 0, 1).ok, false);
});

test("the page loads the same library the tests run", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const lib = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  assert.match(html, /<script src="lib\.js"><\/script>/);
  assert.match(lib, /root\.HookeLib = api/);
  for (const fn of ["springConstant", "system", "wire"]) {
    assert.match(html, new RegExp("HookeLib\\." + fn + "\\("), `page never calls HookeLib.${fn}`);
  }
  assert.match(html, /Amer Karim/);
});

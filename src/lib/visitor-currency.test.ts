import { test } from "node:test";
import assert from "node:assert/strict";
import { visitorCurrency } from "./visitor-currency.ts";

test("visitors in Nigeria see NGN", () => {
    assert.equal(visitorCurrency("NG"), "NGN");
    assert.equal(visitorCurrency("ng"), "NGN");
});

test("visitors elsewhere see USD", () => {
    assert.equal(visitorCurrency("GB"), "USD");
    assert.equal(visitorCurrency("US"), "USD");
});

test("an unknown country falls back to NGN", () => {
    assert.equal(visitorCurrency(null), "NGN");
});

test("a currency query value overrides the country", () => {
    assert.equal(visitorCurrency("NG", "usd"), "USD");
    assert.equal(visitorCurrency("US", ["ngn"]), "NGN");
});

test("an invalid override is ignored", () => {
    assert.equal(visitorCurrency("US", "eur"), "USD");
});

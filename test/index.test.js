import test from "node:test";import assert from "node:assert/strict";import {normalizeBrazilPhone,formatBRL,buildCatalogOrderLink} from "../src/index.js";
test("normalizes Brazilian phone",()=>{assert.equal(normalizeBrazilPhone("(61) 99999-0000"),"5561999990000")});
test("formats BRL",()=>{assert.match(formatBRL(49.9),/49,90/)});
test("builds catalog order link",()=>{const url=buildCatalogOrderLink({phone:"61999990000",storeName:"Loja",items:[{name:"Bolo",quantity:2,price:50}]});assert.ok(url.startsWith("https://wa.me/5561999990000?text="));assert.ok(decodeURIComponent(url).includes("Total estimado"))});

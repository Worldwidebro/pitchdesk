import {test} from "node:test";
import assert from "node:assert/strict";
import {revenueScenario,audiences,sections} from "../lib/pitchdesk/model";
test("scenario arithmetic",()=>assert.deepEqual(revenueScenario(100,250),{monthly:25000,annualized:300000}));
test("zero and invalid inputs",()=>{assert.equal(revenueScenario(0,250).monthly,0);for(const n of [-1,NaN,Infinity,1.5]) assert.throws(()=>revenueScenario(n,250));assert.throws(()=>revenueScenario(1,-1));});
test("template coverage",()=>{assert.equal(audiences.length,6);assert.equal(new Set(sections).size,10);});

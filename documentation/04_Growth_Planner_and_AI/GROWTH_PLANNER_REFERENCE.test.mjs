import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {recommendGrowthPath} from './GROWTH_PLANNER_REFERENCE.mjs';
const c=JSON.parse(readFileSync(new URL('../02_Services/46_SPECIALIST_SERVICE_PACKAGES.json',import.meta.url)));
test('individual gets individual services not retainer',()=>{
 const r=recommendGrowthPath({audience:'individual',goal_primary:'freelancing',support_level:'managed'},c);
 assert.equal(r.recommended_tier,'Individual Services');assert.equal(r.three_month_plan.length,0);
});
test('managed leads maps to Growth and canonical IDs',()=>{
 const r=recommendGrowthPath({audience:'business',goal_primary:'leads',offer_status:'market_ready',delivery_capacity:'yes',support_level:'managed',current_channels:['email']},c);
 assert.equal(r.recommended_tier,'Pathway Growth');assert.ok(r.service_ids.includes('BD03'));assert.equal(r.price,null);
});
test('not ready triggers human discovery',()=>{
 const r=recommendGrowthPath({audience:'business',goal_primary:'leads',offer_status:'planned',delivery_capacity:'no',support_level:'full_cycle'},c);
 assert.equal(r.recommended_tier,'Discovery First');assert.ok(r.readiness_gates.length);
});
test('regulated shows licensing gate',()=>{
 const r=recommendGrowthPath({audience:'business',goal_primary:'partnerships',offer_status:'market_ready',delivery_capacity:'yes',compliance_flags:['regulated_financial_or_health']},c);
 assert.equal(r.recommended_tier,'Discovery First');assert.ok(r.readiness_gates.some(x=>x.includes('licensing')));
});
test('multi-market enterprise, no fake commercial price',()=>{
 const r=recommendGrowthPath({audience:'business',goal_primary:'gtm',offer_status:'market_ready',delivery_capacity:'yes',target_markets:['US','UK'],support_level:'managed'},c);
 assert.equal(r.recommended_tier,'Pathway Enterprise');assert.equal(r.price,null);
});

test('individual with business GTM selected still recommends individual-only services',()=>{
 const r=recommendGrowthPath({audience:'individual',goal_primary:'gtm',support_level:'full_cycle'},c);
 assert.equal(r.recommended_tier,'Individual Services');
 assert.ok(r.service_ids.every(id=>id.startsWith('IN')||id.startsWith('TR')));
 assert.equal(r.three_month_plan.length,0);
});
test('individual with sales goal stays in personal/mentorship scope',()=>{
 const r=recommendGrowthPath({audience:'individual',goal_primary:'sales',support_level:'managed'},c);
 assert.equal(r.recommended_tier,'Individual Services');
 assert.ok(r.service_ids.every(id=>id.startsWith('IN')||id.startsWith('TR')));
});
test('market-ready with unknown delivery capacity is not launch-ready',()=>{
 const r=recommendGrowthPath({audience:'business',goal_primary:'leads',offer_status:'market_ready',support_level:'focused'},c);
 assert.equal(r.recommended_tier,'Discovery First');
 assert.ok(r.readiness_gates.length);
});
test('industry financial_services triggers review even without manually checked flag',()=>{
 const r=recommendGrowthPath({audience:'business',industry:'financial_services',goal_primary:'gtm',offer_status:'market_ready',delivery_capacity:'yes'},c);
 assert.equal(r.recommended_tier,'Discovery First');
 assert.ok(r.readiness_gates.some(s=>s.includes('licensing')));
});
test('industry healthcare triggers review even without manually checked flag',()=>{
 const r=recommendGrowthPath({audience:'business',industry:'healthcare',goal_primary:'leads',offer_status:'market_ready',delivery_capacity:'yes'},c);
 assert.equal(r.recommended_tier,'Discovery First');
});
test('input malformed compliance_flags does not crash recommender',()=>{
 const r=recommendGrowthPath({audience:'business',goal_primary:'leads',offer_status:'market_ready',delivery_capacity:'yes',compliance_flags:null},c);
 assert.equal(r.price,null);
});
test('missing or invalid catalogue rejects unsupported pricing logic',()=>{
 assert.throws(()=>recommendGrowthPath({},[]),/Canonical 46-service catalogue/);
});

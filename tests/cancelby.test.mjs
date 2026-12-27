import test from 'node:test';import assert from 'node:assert';
import {sortByCancelBy,monthlyTotal,savedTotal,urgency,refundLetter,seedSubs} from '../lib/cancelby.mjs';
test('sorts by cancel-by',()=>{assert.equal(sortByCancelBy(seedSubs())[0].name,'StreamPass trial')});
test('totals',()=>{const s=seedSubs();assert.ok(monthlyTotal(s)>17);s[0].status='cancelled';assert.equal(savedTotal(s),24)});
test('urgency',()=>{assert.equal(urgency(1),'red');assert.equal(urgency(9),'green')});
test('refund letter',()=>{assert.match(refundLetter({service:'StreamPass',outage:'2026-12-26',amount:'2 Test-Pi'}),/refund/)});

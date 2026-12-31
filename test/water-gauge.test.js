import test from 'node:test';import assert from 'node:assert/strict';import {waterRatio,approachFill} from '../src/water-gauge.js';
const f={water:5,waterMax:5,refill:0,upgrades:{well:0}};
test('water gauge follows available water',()=>{assert.equal(waterRatio(f),1);assert.equal(waterRatio({...f,water:0}),0);assert.equal(waterRatio({...f,water:2}),.4)});
test('refill preview rises from existing water to full',()=>{assert.equal(waterRatio({...f,water:1,refill:3}),.2);assert.equal(waterRatio({...f,water:1,refill:1.5}),.6);assert.equal(waterRatio({...f,water:5,refill:0}),1);assert.equal(waterRatio({...f,water:0,refill:1,upgrades:{well:2}}),.5)});
test('draining animates without overshoot and pauses when time freezes',()=>{assert.equal(approachFill(1,.8,0),1);assert.ok(approachFill(1,.8,.02)<1);assert.equal(approachFill(1,.8,1),.8)});

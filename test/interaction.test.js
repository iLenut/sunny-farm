import test from 'node:test';import assert from 'node:assert/strict';import {worldTarget} from '../src/interaction.js';
const farm={target:()=>null,spec:{unlock:1},level:0,truck:0};
test('shared hit targets exclude unavailable workshops and moving truck',()=>{assert.equal(worldTarget(farm,320,570).kind,'machine');assert.equal(worldTarget(farm,480,570),null);assert.equal(worldTarget(farm,1000,575).kind,'sell');assert.equal(worldTarget({...farm,truck:4},1000,575),null)});
test('pickups take priority over world controls',()=>{const entity={x:320,y:480};assert.equal(worldTarget({...farm,target:()=>({kind:'drop',entity})},320,480).entity,entity)});

test('animals are inspectable without treating their sprite as empty soil',()=>{const entity={k:'hen',x:500,y:300};assert.equal(worldTarget({...farm,animals:[entity]},500,280).entity,entity)});

test('warehouse label is not a second sales entry point',()=>{assert.equal(worldTarget(farm,1000,414),null);assert.equal(worldTarget(farm,1000,560).kind,'sell')});

test('finished workshop output has a direct pickup target',()=>{const f={...farm,machines:[{ready:true,output:'cake'}]};assert.equal(worldTarget(f,320,483).kind,'output')});

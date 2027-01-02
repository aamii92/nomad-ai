import test from 'node:test';
import assert from 'node:assert/strict';
import {experiences,knowledge} from '../public/catalog.mjs';
import {topic,lessons} from '../public/camp.mjs';
test('Every activity and heritage article links to a lesson',()=>{
  for(const item of experiences)assert.ok(lessons[topic(item)],item.id);
  knowledge.forEach((item,i)=>assert.ok(lessons[topic(item,i)],item.title));
  assert.equal(topic(experiences.find(x=>x.id==='bo-embroidery')),3);
  assert.equal(topic(experiences.find(x=>x.id==='ark-pasture')),2);
});
test('Each lesson has a bilingual title, three steps and a tip',()=>{
  for(const lesson of lessons){
    assert.equal(lesson.length,5);
    for(const line of lesson)assert.match(line,/^[^|]+\|[^|]+$/);
  }
});
import {createFlock,moveFlock} from '../public/flock.mjs';
test('Sheep move away from a nearby herder and can all enter the pen',()=>{
 const flock=createFlock();
 moveFlock(flock,{x:-2,z:1.7},.02);
 assert.ok(flock[0].vx>0 && flock[0].vz<0);
 for(let f=0;f<400;f++)moveFlock(flock,{x:0,z:Math.max(-5.45,5.7-f*2.65/60)},1/60);
 assert.equal(flock.filter(a=>a.home).length,6);
});
test('Sheep cannot cross the fence outside the entrance',()=>{
 const a={x:4,z:-5.99,vx:0,vz:-2,home:false};
 moveFlock([a],{x:4,z:-4},.03);
 assert.equal(a.home,false);
 assert.equal(a.z,-6);
});

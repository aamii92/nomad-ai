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

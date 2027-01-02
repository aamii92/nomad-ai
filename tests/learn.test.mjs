import test from 'node:test'
import assert from 'node:assert/strict'
import {lessons} from '../learn/lessons.js'
import {readFile} from 'node:fs/promises'
test('Three bilingual lessons include feedback and a comprehension check',()=>{
 assert.equal(lessons.length,3)
 for(const l of lessons){
   assert.ok(l.steps.length>=4&&l.terms.length>=3)
   assert.equal(l.quiz.length,4)
   for(const [title,body,action,target,alt,hint] of l.steps){
     assert.ok(target)
     if(alt)assert.ok(hint&&alt!==action)
     for(const s of [title,body,action,...l.quiz])assert.match(s,/^[^|]+\|[^|]+$/)
   }
 }
})
test('The shared asset sheet matches the flock count in the lesson',async()=>{
 const spec=JSON.parse(await readFile('learn/spec.json','utf8'))
 assert.equal(parseInt(lessons[1].steps[0][2]),spec.sheep.count)
 for(const key of ['ger','nomad','horse','sheep'])assert.ok(spec[key])
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {evaluate} from './utils/evaluate.js'
const settings = {kV:70,mA:100,exposureTime:100,distance:100}
const results = {dose:.07,uniformity:.92,imageQuality:9,noise:.12}
test('daily excludes weekly noise, weekly includes it',()=>{
  assert.equal(evaluate({testType:'daily',settings,results}).overall,'PASS')
  assert.equal(evaluate({testType:'weekly',settings,results}).overall,'FAIL')
})
test('missing readings fail the selected checks',()=>{
  assert.equal(evaluate({testType:'daily',settings,results:{...results,dose:NaN}}).overall,'FAIL')
})

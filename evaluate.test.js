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


test('invalid acquisition settings never pass',()=>{
  for (const changes of [{distance:0},{distance:-100},{kV:'70'},{mA:Infinity},{exposureTime:NaN},{filter:'invalid'},{mode:'invalid'}]) {
    const report=evaluate({testType:'daily',settings:{...settings,...changes},results})
    assert.equal(report.overall,'FAIL');assert.equal(report.expectedDose,null)
  }
})
test('unsupported protocols and missing data fail without crashing',()=>{
  for (const input of [undefined,{}, {testType:'constructor',settings,results},{testType:'invalid',settings,results},{testType:'daily',settings},{testType:'daily',results}]) assert.equal(evaluate(input).overall,'FAIL')
})
test('valid dose tolerance boundary',()=>{
  assert.equal(evaluate({testType:'daily',settings,results:{...results,dose:.0735}}).overall,'PASS')
  assert.equal(evaluate({testType:'daily',settings,results:{...results,dose:.0736}}).overall,'FAIL')
})

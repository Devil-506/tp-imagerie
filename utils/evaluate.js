import { TEST_TYPES, REFERENCE_RANGES, calculateExpectedDose } from './calculations.js'

const limits = {kV:[40,120],mA:[10,500],exposureTime:[10,1000],distance:[50,200]}
const filters = ['Al','Cu','Al+Cu','None']
const modes = ['Standard','HighRes','LowDose','Pediatric']

export function evaluate(input) {
  const {testType, results, settings} = input ?? {}
  const required = Object.hasOwn(TEST_TYPES,testType) ? TEST_TYPES[testType].required : []
  const validSettings = !!settings && Object.entries(limits).every(([key,[min,max]]) =>
    Number.isFinite(settings[key]) && settings[key]>=min && settings[key]<=max) &&
    (settings.filter===undefined || filters.includes(settings.filter)) &&
    (settings.mode===undefined || modes.includes(settings.mode))
  const expectedDose = validSettings ? Number(calculateExpectedDose(settings)) : null
  const validDose = Number.isFinite(expectedDose) && expectedDose>0
  const details = {}
  for (const key of required) {
    const value = results?.[key]
    const range = REFERENCE_RANGES[key]
    details[key] = Number.isFinite(value) && (key === 'dose'
      ? validDose && Math.abs(value - expectedDose) <= expectedDose * range.tolerance + 1e-12
      : value >= range.min && value <= range.max)
  }
  return {expectedDose,details,overall:required.length>0 && validDose && Object.values(details).every(Boolean) ? 'PASS' : 'FAIL'}
}

import { TEST_TYPES, REFERENCE_RANGES, calculateExpectedDose } from './calculations.js'

export function evaluate({testType, results, settings}) {
  const expectedDose = Number(calculateExpectedDose(settings))
  const details = {}
  for (const key of TEST_TYPES[testType].required) {
    const value = results[key]
    const range = REFERENCE_RANGES[key]
    details[key] = Number.isFinite(value) && (key === 'dose'
      ? expectedDose > 0 && Math.abs(value - expectedDose) <= expectedDose * range.tolerance + 1e-12
      : value >= range.min && value <= range.max)
  }
  return { expectedDose, details, overall: Object.values(details).every(Boolean) ? 'PASS' : 'FAIL' }
}

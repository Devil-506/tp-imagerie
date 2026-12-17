import React from 'react'
import { TEST_TYPES } from '../utils/calculations'

function Summary({test}) {
  return <>
    <h2>{TEST_TYPES[test.testType].name} · {test.status.overall}</h2>
    <p>{test.deviceId} · {new Date(test.timestamp).toLocaleString()}</p>
    <p>Simulated reference dose {test.status.expectedDose} mGy · tolerance ±5%</p>
    <table><thead><tr><th>Required check</th><th>Reading</th><th>Result</th></tr></thead>
    <tbody>{Object.entries(test.status.details).map(([key,ok]) =>
      <tr key={key}><td>{key}</td><td>{test.results[key]}</td><td>{ok?'PASS':'FAIL'}</td></tr>)}</tbody></table>
    {test.results.notes && <p>{test.results.notes}</p>}
  </>
}
export function ResultsDashboard({test,onBack,onViewHistory}) {
  return <section><Summary test={test}/><button onClick={onBack}>New test</button>
    <button onClick={onViewHistory}>View history</button></section>
}
export function ReportGenerator({test}) {
  return <section><Summary test={test}/><h3>Acquisition settings</h3>
    <p>{Object.entries(test.settings).map(([k,v])=>k+' '+v).join(' · ')}</p>
    <button onClick={()=>window.print()}>Print or save PDF</button></section>
}
export function HistoryPanel({onSelectTest}) {
  const {tests} = useApp()
  return <section><h2>Local history</h2>
    {!tests.length && <p>Submit a test to see it here.</p>}
    {tests.map(t=><div key={t.id}><button onClick={()=>onSelectTest(t)}>
      {new Date(t.timestamp).toLocaleString()} · {t.deviceId} · {t.status.overall}</button></div>)}</section>
}
import { useApp } from '../contexts/AppContext'

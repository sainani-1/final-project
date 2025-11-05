import { useEffect, useState } from 'react'
import { careerMap } from '../data/careerMap'
import { load } from '../utils.localStore'

export default function Recommendations(){
  const [result, setResult] = useState(null)

  useEffect(()=>{
    setResult(load('lastResult', null))
  }, [])

  if(!result){
    return <div className="card"><h1>No results yet</h1><p className="small">Take the test to see recommendations.</p></div>
  }

  const { scores, topTraits, when } = result
  const roles = topTraits.flatMap(t => careerMap[t] || [])

  return (
    <div className="card">
      <h1>Recommendations</h1>
      <p className="small">Top traits: {topTraits.join(', ')} &middot; Taken on {new Date(when).toLocaleString()}</p>
      <hr className="sep" />
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))', gap:16}}>
        {roles.map((r, idx) => (
          <div className="card" key={idx}>
            <div className="badge">{topTraits.find(t => (careerMap[t]||[]).some(x=>x.title===r.title))}</div>
            <h3 style={{marginTop:8}}>{r.title}</h3>
            <p className="small">{r.desc}</p>
          </div>
        ))}
      </div>

      <hr className="sep" />
      <h3>Score Breakdown</h3>
      <ul className="inline">
        {Object.entries(scores).map(([trait, score]) => (
          <li key={trait} className="badge">{trait}: {score}</li>
        ))}
      </ul>
    </div>
  )
}
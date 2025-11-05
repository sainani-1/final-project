import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { defaultQuestions, TRAITS } from '../data/defaultQuestions'
import { load, save } from '../utils.localStore'

export default function Tests(){
  const nav = useNavigate()
  const [answers, setAnswers] = useState({})
  const questions = useMemo(()=> load('questions', defaultQuestions), [])

  useEffect(()=>{
    // ensure questions are saved so Admin can edit later
    save('questions', questions)
  }, [questions])

  function submit(){
    // scoring
    const scores = Object.fromEntries(TRAITS.map(t=>[t, 0]))
    for(const q of questions){
      const pick = answers[q.id]
      if(!pick) continue
      const chosen = q.options.find(o => o.label === pick)
      if(chosen) scores[chosen.trait] += 1
    }
    // find best trait(s)
    const max = Math.max(...Object.values(scores))
    const topTraits = Object.entries(scores).filter(([t,s])=> s===max).map(([t])=> t)

    const result = { when: new Date().toISOString(), scores, topTraits }
    const history = load('history', [])
    history.unshift(result)
    save('history', history)
    save('lastResult', result)
    nav('/recommendations')
  }

  return (
    <div className="card">
      <h1>Career Assessment</h1>
      <p className="small">Choose one answer per question that best matches you.</p>
      <hr className="sep" />
      {questions.map(q => (
        <div key={q.id} className="qblock" style={{marginBottom:16}}>
          <strong>Q{q.id}. {q.text}</strong>
          <ul className="inline">
            {q.options.map(opt => (
              <li key={opt.label}>
                <label className="badge">
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    value={opt.label}
                    checked={answers[q.id] === opt.label}
                    onChange={e=> setAnswers(prev=> ({...prev, [q.id]: e.target.value}))}
                    style={{marginRight:8}}
                  />
                  {opt.label}
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <button className="btn" onClick={submit}>Submit</button>
    </div>
  )
}
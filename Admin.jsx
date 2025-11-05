import { useEffect, useState } from 'react'
import { load, save } from '../utils.localStore'
import { defaultQuestions, TRAITS } from '../data/defaultQuestions'

export default function Admin(){
  const [questions, setQuestions] = useState(()=> load('questions', defaultQuestions))
  const [text, setText] = useState('')
  const [optA, setOptA] = useState('')
  const [optATrait, setOptATrait] = useState(TRAITS[0])

  useEffect(()=>{ save('questions', questions) }, [questions])

  function addQuestion(){
    if(!text.trim() || !optA.trim()) return
    const nextId = Math.max(0, ...questions.map(q=> q.id))+1
    const q = {
      id: nextId,
      text,
      options: [
        { label: optA, trait: optATrait },
      ]
    }
    setQuestions(prev => [...prev, q])
    setText(''); setOptA('')
  }

  function addOption(qid){
    const label = prompt('Option label:')
    if(!label) return
    const trait = prompt(`Trait for "${label}" (Analytical, Creative, Social, Practical):`, TRAITS[0])
    const cleanTrait = TRAITS.includes(trait) ? trait : TRAITS[0]
    setQuestions(prev => prev.map(q => q.id === qid
      ? { ...q, options: [...q.options, {label, trait: cleanTrait}] }
      : q
    ))
  }

  function removeQuestion(qid){
    setQuestions(prev => prev.filter(q => q.id !== qid))
  }

  return (
    <div className="card">
      <h1>Admin Panel</h1>
      <p className="small">Manage assessment questions (stored locally in your browser).</p>
      <hr className="sep" />

      <div className="card" style={{marginBottom:16}}>
        <h3>Add Question (quick)</h3>
        <label>Question text</label>
        <input value={text} onChange={e=> setText(e.target.value)} placeholder="Type the question..." />
        <div style={{display:'grid', gridTemplateColumns:'1fr 180px', gap:10, marginTop:10}}>
          <input value={optA} onChange={e=> setOptA(e.target.value)} placeholder="First option label" />
          <select value={optATrait} onChange={e=> setOptATrait(e.target.value)}>
            {TRAITS.map(t=> <option key={t}>{t}</option>)}
          </select>
        </div>
        <div style={{marginTop:10}}>
          <button className="btn" onClick={addQuestion}>Add Question</button>
        </div>
      </div>

      <h3>Existing Questions</h3>
      <ul>
        {questions.map(q => (
          <li key={q.id} style={{margin:'12px 0'}}>
            <strong>Q{q.id}. {q.text}</strong>
            <ul className="inline" style={{marginTop:6}}>
              {q.options.map(opt => (
                <li className="badge" key={opt.label}>{opt.label} &middot; {opt.trait}</li>
              ))}
            </ul>
            <div style={{marginTop:8, display:'flex', gap:8}}>
              <button className="btn" onClick={()=> addOption(q.id)}>+ Add option</button>
              <button className="btn" onClick={()=> removeQuestion(q.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
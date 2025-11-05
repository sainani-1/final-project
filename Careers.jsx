import { careerMap } from '../data/careerMap'

export default function Careers(){
  return (
    <div className="card">
      <h1>Explore Career Options</h1>
      <p className="small">Browse roles grouped by interest traits.</p>
      <hr className="sep" />
      {Object.entries(careerMap).map(([trait, roles]) => (
        <section key={trait} style={{marginBottom: 20}}>
          <h3>{trait}</h3>
          <ul>
            {roles.map((r, idx) => (
              <li key={idx} style={{margin:'8px 0'}}>
                <div className="badge">{trait}</div>
                <div><strong>{r.title}</strong></div>
                <div className="small">{r.desc}</div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
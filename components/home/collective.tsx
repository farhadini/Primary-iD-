import { getCollective } from "./collective-data"

/** The people who work alongside Dr. Gabi. Hidden until their content can be opened. */
export function Collective({ linked }: { linked: boolean }) {
  const people = getCollective()
  if (!people.length) return null
  return (
    <div className="col">
      <h2>
        And the people who care for <em>the rest of you.</em>
      </h2>
      <p>The Primary Collective works alongside Dr. Gabi, so one place can help with more than your teeth.</p>
      <ul className="ppl">
        {people.map((p, i) => (
          <li key={p.name}>
            <img src={`/api/collective/${i}/`} alt={p.name} loading="lazy" />
            <div>
              <b>{linked ? <a href="/collective/#people">{p.name}</a> : p.name}</b>
              <small>{p.role}</small>
              <span>{p.line}</span>
            </div>
          </li>
        ))}
      </ul>
      {linked && (
        <a className="pill" href="/collective/">
          Meet the Collective
        </a>
      )}
    </div>
  )
}

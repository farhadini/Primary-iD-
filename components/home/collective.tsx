import { PEOPLE } from "@/components/collective/people"

/** The people who work alongside Dr. Gabi. */
export function Collective() {
  return (
    <div className="col">
      <h2>
        And the people who care for <em>the rest of you.</em>
      </h2>
      <p>
        The Primary Collective works alongside Dr. Gabi<span>, so one place can help with more than your teeth</span>.
      </p>
      <ul className="ppl">
        {PEOPLE.map((p) => (
          <li key={p.name}>
            <img src={p.home.photo} alt={p.name} loading="lazy" style={{ "--at": p.home.at } as React.CSSProperties} />
            <div>
              <b>
                <a href="/collective/#people">{p.name}</a>
              </b>
              <small>{p.home.role}</small>
              <span>{p.home.line}</span>
            </div>
          </li>
        ))}
      </ul>
      <a className="pill" href="/collective/">
        Meet the Collective
      </a>
    </div>
  )
}

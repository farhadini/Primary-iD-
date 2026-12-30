import { LandingShell } from "@/components/landing/landing-page"

// Mouth and body: the evidence page. The figures wait on Dr. Gabi's check (70% and 80% for sleep apnea).

const STATS = [
  ["3–4×", "Visits to the dentist vs. the primary care physician"],
  ["91%", "Of systemic diseases show oral manifestations first"],
  ["2×", "Heart disease risk with untreated periodontitis"],
  ["70%", "Of sleep apnea cases go undiagnosed"],
]

const SYSTEMS = [
  { t: "Heart health", p: <>Gum disease <strong>doubles your risk of heart disease.</strong> The same bacteria that inflame your gums travel to the arterial wall, driving the same inflammatory cascade that leads to heart attacks and strokes.</>, s: "+49% CV events · J. Periodontology" },
  { t: "Sleep and airway", p: <>Your jaw shape determines how you breathe at night. A narrow arch, a tongue-tie, or a high palate can close the airway during sleep, setting off snoring, grinding, and <strong>the cardiovascular toll of untreated apnea.</strong></>, s: "80% undiagnosed · STOP-BANG" },
  { t: "Skin and inflammation", p: <>Your complexion reflects your oral microbiome. Psoriasis and some other skin conditions <strong>show up more often in people with gum disease.</strong> Researchers are still working out why, so we look at both.</>, s: "3× skin issues · JCAD" },
  { t: "Longevity", p: <>Oral health is one of the most predictive markers of lifespan. <strong>P. gingivalis, a periodontal pathogen, has been found in the brains of Alzheimer's patients.</strong> The mouth is on the front line of how long, and how well, you live.</>, s: "We use Life's Essential 8" },
]

// [who, visits a year, share of the longest bar]
const VISITS = [
  ["Your dentist", "2–4", 100],
  ["Primary care MD", "0.7", 28],
  ["Cardiologist", "0.3", 12],
  ["Dermatologist", "0.2", 8],
  ["Neurologist", "0.1", 4],
] as const

const RISING = [
  ["Chronic Fatigue", "11,027%"],
  ["Bipolar (Youth)", "10,833%"],
  ["Fibromyalgia", "7,272%"],
  ["Autism", "2,094%"],
  ["Celiac", "1,111%"],
  ["ADHD", "819%"],
  ["Lupus", "787%"],
  ["Hypothyroidism", "702%"],
  ["Osteoarthritis", "449%"],
  ["Sleep Apnea", "430%"],
  ["Diabetes", "305%"],
  ["Alzheimer's", "299%"],
  ["Depression", "280%"],
]

const CANCER = [
  ["1 in 3", "Cancer deaths are linked to preventable lifestyle factors"],
  ["30%", "Of cancer cases start with infection (HPV, Hepatitis, H. pylori)"],
  ["1 in 10", "Adults carry oral HPV without ever knowing it"],
]

const CANCERS = ["Breast", "Lung", "Colon / Rectum", "Prostate", "Skin", "Stomach"]
const DEADLIEST = ["Breast", "Lung", "Colon / Rectum", "Stomach"]

const RISKS = [
  ["Smoking", "82%", 82],
  ["High BMI", "55%", 55],
  ["Alcohol", "40%", 40],
  ["Low fruit/veg", "30%", 30],
  ["Inactivity", "25%", 25],
] as const

const DIMENSIONS = [
  { t: "Oral health", p: "Caries-risk assessment: cavities and gum-disease risk" },
  { t: "Sleep and airway", p: "Sleep-apnea screening: breathing and apnea risk" },
  { t: "Nutrition", p: "MEDAS: Mediterranean adherence" },
  { t: "Family history", p: "Family-history review: inherited disease risk" },
  { t: "Longevity", p: "Life’s Essential 8: cardiovascular and metabolic" },
]

const Bars = ({ title, rows, note }: { title: string; rows: readonly (readonly [string, string, number])[]; note?: string }) => (
  <div className="bars">
    <h3>{title}</h3>
    <dl>{rows.map(([t, v, w]) => <div key={t}><dt>{t}</dt><dd><i style={{ width: `${w}%` }} /></dd><dd>{v}</dd></div>)}</dl>
    {note ? <p>{note}</p> : null}
  </div>
)

export default function OralSystemicPage() {
  return (
    <LandingShell>
      <section className="top long">
        <div>
          <div>
            <p className="eb">A letter from Dr. Tzur Gabi, founder</p>
            <h1>Your mouth is a window to your whole body. <em>Not a separate system.</em></h1>
            <p className="lead">What happens in your mouth does not stay there. It travels to your heart, your brain, your immune system, and every system in between.</p>
            <div className="acts">
              <a className="pill" href="/primary-id/">Build my Primary iD</a>
              <a className="txt" href="/book/">Book a visit</a>
            </div>
          </div>
          <div className="pic glow thing"><img className="cut" src="/home/gabi.webp" alt="Dr. Tzur Gabi, prosthodontist" fetchPriority="high" /></div>
        </div>
      </section>

      <section className="sec">
        <dl className="stats">{STATS.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
      </section>

      <section className="sec">
        <div className="hd">
          <h2>The mouth is not the beginning of your smile. It is the <em>beginning of everything.</em></h2>
          <p>For decades, dentistry and medicine operated in silos. You saw your doctor for your body. You saw your dentist for your teeth. What we now know is that this division was never biologically real.</p>
          <p>Inflammation, bacteria, airway restriction, microbiome imbalance: these do not respect the line between a dental chair and an exam table. They travel. They accumulate. And by the time they show up elsewhere in your body, the signal started here.</p>
          <blockquote>“The question is not just what is happening in your mouth. It is what your mouth is already telling us about the rest of you.”<cite>Dr. Tzur Gabi</cite></blockquote>
        </div>
      </section>

      <section className="sec">
        <div className="hd">
          <h2>What your mouth is quietly <em>telling four other systems</em></h2>
          <p>It’s sending signals to your heart, your sleep, your skin, and your lifespan right now. Here’s what the research shows.</p>
        </div>
        <ul className="cards">{SYSTEMS.map((x) => <li key={x.t}><h3>{x.t}</h3><p>{x.p}</p><p className="src">{x.s}</p></li>)}</ul>
      </section>

      <section className="sec two">
        <Bars title="Average visits per year, adults 30–65" rows={VISITS} note="Source: JADA, ADA Health Policy Institute" />
        <div>
          <h2>Your dentist sees you more than any <em>other doctor you have</em></h2>
          <p className="lead">The question isn’t whether oral health connects to whole-body health. It does. The question is who’s looking.</p>
          <p className="lead">That frequency is the single biggest untapped opportunity in preventive medicine, if the dentist is trained to see beyond the teeth.</p>
        </div>
      </section>

      <section className="sec">
        <div className="hd">
          <h2>Autoimmune disease is rising at a rate we <em>cannot ignore</em></h2>
          <p>One in ten people now lives with an autoimmune condition. These diseases don’t start in the organ they attack. They start in the gut, the airway, and the mouth.</p>
          <p>Chronic low-grade inflammation is the through-line. And the mouth is one of the most modifiable sources of that inflammation in the whole body.</p>
        </div>
        <h3 style={{ marginTop: 30 }}>The rise over thirty years</h3>
        <dl className="stats small">{RISING.map(([t, n]) => <div key={t}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
        <blockquote>If we catch inflammation where it starts, in the oral microbiome, we can intercept the cascade before it becomes a diagnosis.</blockquote>
      </section>

      <section className="sec">
        <div className="hd">
          <h2>The earliest signs of oral and throat cancer often show up <em>in the mouth first</em></h2>
          <p>And your dentist is the doctor most likely to spot the earliest signals, in the mouth, in the throat, in the breath, in the tissue.</p>
        </div>
        <dl className="stats three" style={{ marginTop: 34 }}>{CANCER.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
        <div className="half">
          <Bars title="Lifestyle-driven risk factors" rows={RISKS} />
          <div>
            <h3>Most common cancers worldwide</h3>
            <ul className="list">{CANCERS.map((c) => <li key={c} className="kv"><span>{c}</span>{DEADLIEST.includes(c) ? <small>Among the deadliest</small> : null}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="sec two">
        <ul className="list" style={{ marginTop: 0 }}>{DIMENSIONS.map((d) => <li key={d.t}><h3>{d.t}</h3><p>{d.p}</p></li>)}</ul>
        <div>
          <h2>Five dimensions. <em>One Primary iD.</em></h2>
          <p className="lead">We don’t guess where to intervene. We measure it, across five dimensions backed by validated clinical instruments.</p>
          <p className="lead">Your scores guide the conversation, they don’t write the plan. They tell us where to look. Dr. Gabi then confirms what the exam and imaging actually show before anything is recommended.</p>
        </div>
      </section>

      <section className="sec">
        <div className="hd">
          <h2>The conversation starts with <em>your mouth</em></h2>
          <p>About ten minutes. Five validated chapters. One Primary iD score that shapes your care, and your plan.</p>
          <div className="acts">
            <a className="pill" href="/primary-id/">Build my Primary iD</a>
            <a className="txt" href="/book/">Book a comprehensive evaluation</a>
          </div>
          <blockquote>“If you care about your heart, your sleep, your skin, and how long you live, then you care about your oral health. These are not separate conversations. They are the same conversation.”<cite>Dr. Tzur Gabi</cite></blockquote>
        </div>
      </section>
    </LandingShell>
  )
}

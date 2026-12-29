import { SiteHeader, SiteFooter, ArticleContainer, Hero, H2, FAQ } from "@/components/site-shell"
import { FAQPageSchema, BreadcrumbSchema } from "@/components/schema"

const INSURANCE = [
  { q: "Do you take my insurance?", a: "We accept all PPO plans. We pre-authorize your benefits before treatment so you know exactly what your plan covers and what your out-of-pocket will be.", link: { label: "See the three ways to come in", href: "/new-patient/#cost" } },
  { q: "What's the difference between your membership and insurance?", a: "Insurance pays a third party (your employer or you) for a contract that limits coverage. Our membership is a direct arrangement: you pay us one flat annual fee and receive comprehensive preventive care plus member pricing on restorative work. The two work together: many patients use insurance for restorative work and membership for the comprehensive preventive care insurance doesn't cover.", link: { label: "See the membership", href: "/membership/" } },
  { q: "Do you accept HSA / FSA?", a: "Yes. Most dental work is HSA/FSA-eligible. We provide receipts coded for reimbursement." },
  { q: "What if I don't have insurance?", a: "Our membership is designed for this. One fee, once a year, no claim forms, no surprises.", link: { label: "See the membership", href: "/membership/" } },
]

const FIRST_VISIT = [
  { q: "How long is the first visit?", a: "About an hour with insurance or as a member, and 40 minutes for an Express Visit. If your gums are ready for a cleaning the same day, that adds about 30 minutes.", link: { label: "See your first visit", href: "/new-patient/" } },
  { q: "What happens at the first visit?", a: "We look at your teeth, gums, bite and airway, take the x-rays you need, and check for oral cancer. Dr. Gabi goes through what they see with you, along with your Primary iD, and you leave with a written plan.", link: { label: "See your first visit", href: "/new-patient/" } },
  { q: "What does it cost?", a: "There are three ways to come in: with PPO insurance, as a member for $499 a year, or an Express Visit for $99. The first visit page shows what each one includes.", link: { label: "Compare the three ways", href: "/new-patient/#cost" } },
  { q: "What should I bring?", a: "Your insurance card if you have one, a list of your medicines and supplements, and any x-rays from the last year. We can ask your last dentist for them.", link: { label: "See your first visit", href: "/new-patient/" } },
  { q: "I’m nervous about the dentist. What can you do?", a: "Tell us when you book. We go slowly, we stop when you say stop, and nitrous is available. For longer treatment Dr. Gabi can talk with you about sedation by mouth." },
  { q: "Is the first visit covered by insurance?", a: "Most PPO plans pay for the exam, the basic x-rays and the cleaning. We check your benefits before the visit, so you know what your plan pays and what is left for you.", link: { label: "Book with insurance", href: "/book/?way=insurance" } },
  { q: "How do I book?", a: "Choose how you want to come in on the booking page. Then pick a time from the calendar. For a membership or an Express Visit, you pay online right after you book. We never take card numbers by phone. You can also call (310) 826-8260.", link: { label: "Book a visit", href: "/book/" } },
]

const PRACTICE = [
  { q: "What is the Primary iD?", a: "A short set of questions about five parts of your health: your mouth, your sleep and airway, what you eat, your family history, and longevity. You get a score for each and see where to start. It is a guide for your visit, not a diagnosis. Members are scored again every year.", link: { label: "How the Primary iD works", href: "/five-dimensions/" } },
  { q: "Do you offer second opinions?", a: "Yes. Bring your X-rays, CBCT scan, and proposed treatment plan from another provider. We'll give you our independent read on materials, timing, and whether the work proposed is the right path. This is one of the most common reasons new patients come to us.", link: { label: "Bring us your plan", href: "/second-opinion/" } },
  { q: "Is the SMART mercury removal protocol safe?", a: "Yes. The SMART (Safe Mercury Amalgam Removal Technique) protocol, developed by the IAOMT, uses rubber dam isolation, high-volume evacuation, separate air supply, and mercury vapor capture to reduce exposure to a fraction of conventional removal. We use it on every amalgam removal, never as an add-on charge.", link: { label: "How safe removal works", href: "/safe-mercury-removal/" } },
  { q: "What materials do you use for fillings, crowns, and implants?", a: "Biocompatible by default. Composite resin (BPA-free) for smaller restorations; ceramic inlays/onlays for larger; full ceramic crowns. For implants we offer both titanium and zirconia. For patients with documented sensitivities, we do material-sensitivity testing (MELISA) before placing permanent work.", link: { label: "Zirconia and titanium implants", href: "/dental-implant/zirconia/" } },
  { q: "Can you help with snoring or sleep apnea?", a: "We screen your airway and look for signs that your sleep needs attention. Sleep apnea is diagnosed by a sleep physician, usually with a sleep test at home, and we help you arrange that. If your physician recommends an oral appliance, we can make and fit it.", link: { label: "Snoring and airway", href: "/airway-sleep/" } },
  { q: "Do you treat children?", a: "We see teens and young adults. For young children we refer to pediatric specialists we trust." },
]

const ALL = [...INSURANCE, ...FIRST_VISIT, ...PRACTICE]

export default function FAQPage() {
  return (
    <>
      <SiteHeader />
      <FAQPageSchema questions={ALL.map((f) => ({ question: f.q, answer: f.a }))} />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://myprimaryid.com/" },
        { name: "FAQ", url: "https://myprimaryid.com/faq/" },
      ]} />

      <ArticleContainer>
        <Hero
          eyebrow="FAQ"
          title={<>Questions, <em>answered.</em></>}
          image={{ src: "/home/gabi.webp", alt: "Dr. Tzur Gabi, smiling", cut: true }}
          subtitle="What patients ask most often about insurance, the first visit, and how we work."
        />
        <H2>Insurance & membership</H2>
        <FAQ items={INSURANCE} />
        <H2>Your first visit</H2>
        <FAQ items={FIRST_VISIT} />
        <H2>How we work</H2>
        <FAQ items={PRACTICE} />
        <p style={{ fontFamily: '"LP Montserrat", Arial, sans-serif', fontSize: 15, margin: "40px 0 0", display: "flex", flexWrap: "wrap", gap: "14px 26px", alignItems: "center" }}>
          <a href="/book/" style={{ display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 28px", borderRadius: 999, background: "#0E2240", color: "#fff", fontWeight: 600, textDecoration: "none" }}>Book a visit</a>
          <a href="/new-patient/" style={{ color: "#0E2240", fontWeight: 600 }}>See your first visit</a>
          <a href="/five-dimensions/" style={{ color: "#0E2240", fontWeight: 600 }}>How the Primary iD works</a>
        </p>
      </ArticleContainer>
      <SiteFooter />
    </>
  )
}

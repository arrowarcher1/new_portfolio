import { useState } from 'react'
import { FiArrowUp, FiChevronDown, FiSearch, FiZap } from 'react-icons/fi'
import { SlackIcon, GitHubIcon, LinearIcon, JiraIcon, ConfluenceIcon } from './BrandIcons'

const tools = {
  Slack: SlackIcon,
  GitHub: GitHubIcon,
  Jira: JiraIcon,
  Linear: LinearIcon,
  Confluence: ConfluenceIcon,
}

// Fictional incidents for the standalone portfolio. Nothing visitors type
// leaves the page. The product uses vector search and a streamed summary.
const incidents = [
  {
    label: 'Two receipts',
    question: 'Why two receipts?',
    terms: ['receipt', 'receipts', 'duplicate', 'duplicates', 'twice', 'email', 'emails', 'webhook', 'payment', 'billing', 'invoice', 'checkout'],
    answer: 'A retry delivered the same payment event twice. The team fixed it by saving the event ID with the email job and skipping IDs already in the queue.',
    sources: [
      ['GitHub', '#482', 'Make webhook retries idempotent', 'Added a unique constraint on the payment event ID. Replaying a delivery now creates just one email job.'],
      ['Slack', '#payments', 'Two emails for a single order', 'Support confirmed one charge. Both messages traced back to the same event after a delivery timeout.'],
    ],
  },
  {
    label: 'Login loop',
    question: 'Why does login loop?',
    terms: ['login', 'signin', 'sign', 'signing', 'loop', 'session', 'sso', 'auth', 'cookie', 'cookies', 'redirect', 'redirects', 'password'],
    answer: 'The browser held two session cookies after the domain migration. The team expired the old cookie before setting the new one on the shared domain.',
    sources: [
      ['Jira', 'AUTH-86', 'Remove legacy session cookie', 'The callback now clears the host-only cookie first. Returning users keep their session when they reach the dashboard.'],
      ['Confluence', 'Runbook', 'Domain migration checks', 'The loop only affected existing sessions. A fresh browser profile had a single cookie and signed in normally.'],
    ],
  },
  {
    label: 'Old UI',
    question: 'Why is the UI stale?',
    terms: ['stale', 'old', 'ui', 'build', 'builds', 'deploy', 'deployment', 'cache', 'cached', 'caching', 'release', 'cdn', 'refresh', 'assets'],
    answer: 'The CDN kept serving an old HTML file that referenced the previous build. The team made HTML revalidate on each request and kept long cache lifetimes for versioned assets.',
    sources: [
      ['Linear', 'WEB-217', 'Revalidate the app shell', 'Changed the cache policy for index.html and invalidated the existing CDN entry. Hashed bundles still use immutable caching.'],
      ['GitHub', '#641', 'Check asset versions after release', 'The deployment check compares the bundle in the served HTML with the current build manifest.'],
    ],
  },
]

function lookup(query) {
  const words = new Set(query.toLowerCase().match(/[a-z]+/g))
  let match = null
  let best = 0
  for (const incident of incidents) {
    const score = incident.terms.filter(term => words.has(term)).length
    if (score > best) {
      best = score
      match = incident
    }
  }
  return match
}

export function IntegrationFlow() {
  return (
    <svg className="ff-flow" viewBox="0 0 392 148" role="img" aria-label="Slack, GitHub, Jira, Linear and Confluence feed FrictionFree">
      {Object.entries(tools).map(([name, Icon], i) => {
        // The straight runs pass between tiles before the five curves narrow.
        const x = i % 2 ? 82 : 22
        const y = 22 + i * 26
        const port = 58 + i * 8
        const route = `M${x + 19} ${y} H128 C218 ${y} 232 ${port} 336 ${port}`
        return (
          <g key={name}>
            <title>{name}</title>
            <path className="ff-track" d={route} />
            <path className="ff-signal" d={route} pathLength="100" style={{ animationDelay: `${-i * .72}s` }} />
            <rect x={x - 19} y={y - 19} width="38" height="38" rx="10" />
            <Icon x={x - 10} y={y - 10} width="20" height="20" />
          </g>
        )
      })}
      <rect x="336" y="48" width="52" height="52" rx="14" fill="white" />
      <FiZap x="349" y="61" size="26" color="black" />
    </svg>
  )
}

function Source({ source, open, onClick }) {
  const [name, ref, title, detail] = source
  const Icon = tools[name]
  return (
    <div className="ff-source">
      <button aria-expanded={open} onClick={onClick}>
        <Icon width="17" height="17" aria-label={name} role="img" />
        <span>{title}</span><small>{ref}</small><FiChevronDown aria-hidden="true" />
      </button>
      {open && <p>{detail}</p>}
    </div>
  )
}

export default function FrictionFree() {
  const [query, setQuery] = useState(incidents[0].question)
  const [result, setResult] = useState(incidents[0])
  const [open, setOpen] = useState(null)

  function show(incident) {
    setOpen(null)
    setResult(incident)
  }

  return (
    <div className="ff-demo">
      <div className="ff-heading"><FiZap /> FrictionFree <span>Sample workspace</span></div>
      <form role="search" aria-label="Search sample tickets" onSubmit={event => {
        event.preventDefault()
        show(lookup(query))
      }}>
        <FiSearch aria-hidden="true" />
        <input aria-label="Describe the problem" placeholder="Describe the problem…" value={query}
          onChange={event => setQuery(event.target.value)} maxLength={160} autoComplete="off" />
        <button aria-label="Search tickets" disabled={!query.trim()}><FiArrowUp /></button>
      </form>
      <div className="ff-questions">
        {incidents.map(incident => (
          <button key={incident.label} aria-pressed={incident.question === query} onClick={() => {
            setQuery(incident.question)
            show(incident)
          }}>{incident.label}</button>
        ))}
      </div>
      <div className="ff-result" aria-live="polite" aria-atomic="true">
        {result ? <div key={result.label}>
          <div className="ff-label">Past resolution</div>
          <p>{result.answer}</p>
        </div> : <p>No matching sample tickets. Try one of the three examples above.</p>}
      </div>
      {result && <>
        <div className="ff-label">Sources</div>
        {result.sources.map((source,i) => (
          <Source key={source[1]} source={source} open={open === i} onClick={() => setOpen(open === i ? null : i)} />
        ))}
      </>}
    </div>
  )
}

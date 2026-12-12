import { ARCHIPELAGO_PROJECTS, FEATURED_PROJECTS } from '../../data/content'

const converge = FEATURED_PROJECTS.find(project => project.id === 'converge')

export const projects = [
  {
    id: 'oracle',
    title: 'Oracle',
    summary: 'Credential verification',
    role: 'Oracle-sponsored capstone · Lehigh University',
    tagline: 'Verifying off-chain credentials on-chain',
    prompt: 'Can you use the same proof twice?',
    description: 'I built the issuer and wallet flows and implemented single-use verification requests in Solidity. I compared the exact bytes signed by the Credo wallet with the data verified by the contract.',
    implementation: 'Our team rebuilt Oracle’s decentralized identity registry on Hyperledger Besu. The verifier checks the issuer and holder signatures and closes the request in one transaction.',
    tech: ['Hyperledger Besu', 'Solidity', 'Credo', 'DIDComm', 'Hardhat', 'JSON-LD', 'TypeScript'],
  },
  {
    id: 'frictionfree',
    title: 'FrictionFree',
    summary: 'Engineering search',
    prompt: 'Search a sample workspace for a bug your team has seen before.',
    tagline: 'Find the fix your team already shipped.',
    description: 'An engineer reports duplicate receipts. The fix is buried in a ticket about webhook retries. FrictionFree connects the two by searching across Slack, GitHub, Jira, Linear, and Confluence.',
    implementation: 'FrictionFree uses pgvector to rank a team’s tickets by meaning. Groq streams an answer based on the recorded fixes. GitHub webhooks keep issue status in sync when tickets close or reopen.',
    tech: ['TypeScript', 'PostgreSQL', 'pgvector', 'Groq', 'SSE', 'Webhooks'],
    status: 'In private testing',
    link: 'https://frictionfree.andrewvo.dev/',
    linkLabel: 'Visit FrictionFree',
  },
  {
    id: 'vitu',
    title: 'Vitu',
    summary: 'Vehicle ownership',
    prompt: 'Try transferring a vehicle before the lender releases its lien.',
    role: 'Software Engineer Intern · Vitu',
    tagline: 'Who can transfer a vehicle title?',
    description: 'A dealer needs to prove ownership, a lender needs to release its lien, and a buyer needs to know when the title changes hands.',
    implementation: 'I built the C# and .NET backend with ASP.NET Core. Time-limited codes let verified users transfer titles, while auction houses could validate a title without transferring it. I used immudb to make the custody history tamper-evident.',
    tech: ['C#', '.NET', 'ASP.NET Core', 'immudb', 'Cryptography'],
  },
  { ...converge, headline: 'Can two AI agents agree on a price?', prompt: 'Watch two agents negotiate without revealing their price limits.', summary: 'AI negotiation', status: 'Best Idea · Agentathon' },
]

export const moreProjects = [
  ...FEATURED_PROJECTS.filter(project => project !== converge),
  ...ARCHIPELAGO_PROJECTS,
]

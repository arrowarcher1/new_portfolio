import { useState } from 'react'
import { FiArrowRight, FiCheck, FiCreditCard, FiDatabase, FiFileText, FiHome, FiKey, FiRotateCcw, FiShield, FiUser } from 'react-icons/fi'
import { issueExample } from './credentialExample'

const credentialSteps = [['Issuer', FiFileText], ['Holder', FiUser], ['Verifier', FiShield]]
const transferSteps = [['Dealer', FiHome], ['Lender', FiCreditCard], ['Buyer', FiKey]]

function Flow({ steps, progress }) {
  return (
    <ol className="cb-flow">
      {steps.map(([name, Icon], i) => (
        <li key={name} className={i < progress ? 'complete' : ''} aria-current={i === progress ? 'step' : undefined}>
          <span><Icon />{i < progress && <FiCheck />}</span>
          {name}
        </li>
      ))}
    </ol>
  )
}

const outcomes = {
  ready: 'Start with a sample student credential.',
  issued: 'The holder can now sign a proof for verifier A’s request.',
  presented: 'Verify at A, switch off the issuer in the registry, or try a different claim or verifier.',
  inactive: 'Rejected. The issuer’s identifier is inactive in the registry. Reactivate it to retry the open request.',
  wrongVerifier: 'Rejected. This proof was signed for A. Its original request is still open.',
  altered: 'Rejected. Changing “Student” to “Staff” invalidated the signature. The request is still open.',
  verified: 'Accepted. Verifier A marked the request as used. Try sending the same proof again.',
  replay: 'Replay rejected. Verifier A already used this request.',
  error: 'The browser could not complete this step. Reset the example to try again.',
}

export function CredentialDemo() {
  const [issued, setIssued] = useState(null)
  const [verify, setVerify] = useState(null)
  const [result, setResult] = useState('ready')
  const [issuerActive, setIssuerActive] = useState(true)
  const [busy, setBusy] = useState(false)
  const used = result === 'verified' || result === 'replay'
  const progress = used ? 3 : verify ? 2 : issued ? 1 : 0

  async function advance({ claim = 'Student', target = 'A' } = {}) {
    setBusy(true)
    try {
      if (!issued) {
        setIssued(await issueExample())
        setResult('issued')
      } else if (!verify) {
        const check = await issued.present()
        setVerify(() => check)
        setResult('presented')
      } else {
        setResult(await verify(claim, target, issuerActive))
      }
    } catch {
      setResult('error')
    } finally {
      setBusy(false)
    }
  }

  function reset() {
    setIssuerActive(true)
    setIssued(null)
    setVerify(null)
    setResult('ready')
  }

  return (
    <div className="cb-workflow">
      <div className="cb-workflow-head">
        <strong>Credential verification</strong>
        <button aria-label="Reset credential example" disabled={busy} onClick={reset}><FiRotateCcw /></button>
      </div>
      <div className="cb-record">
        <span>{issued?.credential.signed ? 'Local signatures' : 'Simulation'}</span>
        <span>{used ? 'Request used' : verify ? 'Request open' : issued ? 'Issued' : 'Not issued'}</span>
      </div>
      <p role="status">{result === 'presented' && !issuerActive
        ? 'Issuer deactivated. Verify at A to see why the registry matters.'
        : outcomes[result]}</p>
      <div className="cb-workflow-actions">
        {result === 'replay' || result === 'error'
          ? <button onClick={reset}>Start over <FiRotateCcw /></button>
          : <button disabled={busy} onClick={() => advance()}>
              {['Issue credential', 'Present proof', 'Verify at A', 'Replay proof'][progress]} <FiArrowRight />
            </button>}
        {progress === 2 && issuerActive && <>
          <button disabled={busy} onClick={() => advance({ claim: 'Staff' })}>Alter claim</button>
          <button disabled={busy} onClick={() => advance({ target: 'B' })}>Try verifier B</button>
        </>}
      </div>
      <div className="cb-proof-flow">
        <Flow steps={credentialSteps} progress={progress} />
        <div className="cb-registry">
          <span><FiDatabase /> DID registry</span>
          {progress === 2 ? (
            <button type="button" role="switch" aria-label="Issuer active" aria-checked={issuerActive}
              disabled={busy} onClick={() => {
                setIssuerActive(!issuerActive)
                setResult('presented')
              }}>
              {issuerActive ? 'Issuer active' : 'Issuer inactive'} <i aria-hidden="true" />
            </button>
          ) : <span>Issuer active</span>}
        </div>
      </div>
    </div>
  )
}

const transfer = [
  ['Verify ownership', 'The dealer offers vehicle A17 for sale. Check the title record before starting the transfer.'],
  ['Release lien', 'The dealer owns A17. The lender still has an active lien.'],
  ['Transfer title', 'The lender released its lien. The dealer can now transfer the title to the buyer.'],
  ['Start over', 'Transfer complete. The buyer now holds the title to A17.'],
]

export function TitleDemo() {
  const [step, setStep] = useState(0)
  const [blocked, setBlocked] = useState(false)
  function go(next) {
    setStep(next)
    setBlocked(false)
  }
  return (
    <div className="cb-workflow">
      <div className="cb-workflow-head">
        <strong>Title transfer</strong>
        <button aria-label="Reset title example" onClick={() => go(0)}><FiRotateCcw /></button>
      </div>
      <Flow steps={transferSteps} progress={step} />
      <div className="cb-record"><span>Fictional vehicle · A17</span><span>{step === 3 ? 'Buyer' : 'Dealer'} holds title</span></div>
      <p role="status">{blocked ? 'Transfer blocked. Only the lender can release the lien in this example.' : transfer[step][1]}</p>
      <div className="cb-workflow-actions">
        <button onClick={() => go((step + 1) % transfer.length)}>{transfer[step][0]} {step === 3 ? <FiRotateCcw /> : <FiArrowRight />}</button>
        {step === 1 && <button onClick={() => setBlocked(true)}>Try transferring early</button>}
      </div>
    </div>
  )
}

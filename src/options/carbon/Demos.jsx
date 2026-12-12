import { useEffect, useState } from 'react'
import { FiPause, FiPlay, FiRotateCcw } from 'react-icons/fi'
import { CredentialDemo, TitleDemo } from './Workflows'
import FrictionFree from './FrictionFree'

const bid = [60, 72, 79, 83, 90, 95, 100]
const ask = [140, 126, 116, 112, 108, 103, 100]
const last = bid.length - 1

function Negotiation({ active }) {
  const [turn, setTurn] = useState(0)
  const [playing, setPlaying] = useState(false)
  const deal = turn === last

  useEffect(() => {
    if (!active || deal) {
      setPlaying(false)
      return
    }
    if (!playing) return
    const timer = setTimeout(() => setTurn(turn + 1), 950)
    return () => clearTimeout(timer)
  }, [active, playing, turn, deal])

  function seek(round) {
    setPlaying(false)
    setTurn(round)
  }

  return (
    <div className="cb-demo cb-plot">
      <div className="cb-playback">
        <button onClick={() => {
          if (deal) setTurn(0)
          setPlaying(!playing)
        }}>
          {playing ? <FiPause /> : <FiPlay />}
          {playing ? 'Pause' : deal ? 'Play again' : turn ? 'Resume' : 'Play negotiation'}
        </button>
        <button aria-label="Restart negotiation" onClick={() => seek(0)}><FiRotateCcw /></button>
        <span role="status">{deal ? 'Deal at $100' : 'Round ' + (turn + 1) + ' / 7'}</span>
      </div>
      <input type="range" aria-label="Negotiation round" min="0" max={last} value={turn}
        aria-valuetext={`Round ${turn + 1}, buyer $${bid[turn]}, seller $${ask[turn]}`}
        onChange={event => seek(Number(event.target.value))} />
      <div className="cb-readout">
        <span>Buyer <b>${bid[turn]}</b></span>
        <span>Seller <b>${ask[turn]}</b></span>
      </div>
      <svg viewBox="0 0 400 170" aria-hidden="true">
        {[15,50,85,120,155].map(y => <path key={y} d={`M14 ${y}H386`} stroke="#383838" strokeDasharray="2 5" />)}
        {[bid, ask].map((prices, side) => (
          <g key={side} stroke={side ? '#ccc' : 'var(--accent)'} fill="none" strokeWidth="1.75">
            {prices.slice(0,turn + 1).map((price,i) => (
              <g key={i} className="cb-offer">
                {i > 0 && <line x1={14 + (i-1)*62} y1={85 + (100-prices[i-1])*1.75}
                  x2={14+i*62} y2={85+(100-price)*1.75} strokeDasharray={side ? '5 4' : undefined} />}
                <circle cx={14+i*62} cy={85+(100-price)*1.75} r={i === turn ? 5 : 3} fill={turn === i ? 'white' : '#111'} />
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}

const demos = { oracle: CredentialDemo, frictionfree: FrictionFree, vitu: TitleDemo, converge: Negotiation }

export default function Demo({ project, active }) {
  const Example = demos[project.id]
  return <Example active={active} />
}

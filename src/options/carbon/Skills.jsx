import { projects } from './projects'
import { FiArrowUp, FiCpu, FiLock, FiRadio } from 'react-icons/fi'
import {
  SiCplusplus, SiDotnet, SiGo, SiLlvm, SiNodedotjs, SiPostgresql,
  SiReact, SiSharp, SiSocketdotio, SiSolidity, SiTypescript,
} from 'react-icons/si'

const skills = {
  Languages: [
    ['TypeScript', SiTypescript, 'converge', 'Converge'],
    ['Go', SiGo, 'oracle-role', 'Oracle'],
    ['C#', SiSharp, 'vitu', 'Vitu'],
    ['C++', SiCplusplus, 'lehigh', 'Lehigh'],
    ['Solidity', SiSolidity, 'oracle', 'Oracle'],
  ],
  'Web & data': [
    ['PostgreSQL', SiPostgresql, 'frictionfree', 'FrictionFree'],
    ['.NET', SiDotnet, 'vitu', 'Vitu'],
    ['React', SiReact, 'vomar', 'Vomar'],
    ['Node.js', SiNodedotjs, 'converge', 'Converge'],
    ['Socket.io', SiSocketdotio, 'vomar', 'Vomar'],
  ],
  Systems: [
    ['LLVM', SiLlvm, 'lehigh', 'Lehigh'],
    ['Cryptography', FiLock, 'vitu', 'Vitu'],
    ['WebSockets', FiRadio, 'vomar', 'Vomar'],
    ['AI agents', FiCpu, 'converge', 'Converge'],
  ],
}

export default function Skills() {
  return (
    <div id="skills">
      <h3>Skills in practice</h3>
      <div className="cb-skill-groups">
        {Object.entries(skills).map(([label, items]) => (
          <div key={label}>
            <h4>{label}</h4>
            <ul className="cb-tools">
              {items.map(([name, Icon, id, company]) => (
                <li key={name}>
                  <a href={'#' + id}>
                    <Icon aria-hidden="true" />{name} <span>{company} {projects.some(project => project.id === id) ? 'demo' : 'role'}</span>
                    <FiArrowUp aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

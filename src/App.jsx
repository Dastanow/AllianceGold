import { useState } from 'react'
import Roster from './Roster'
import Settlement from './Settlement'

export default function App() {
  const [tab, setTab] = useState('roster')
  return (
    <>
      <div className="page" style={{ paddingBottom: 0 }}>
        <div className="tabs">
          <button className={'tab ' + (tab === 'roster' ? 'active' : '')} onClick={() => setTab('roster')}>Кто на вахте</button>
          <button className={'tab ' + (tab === 'settle' ? 'active' : '')} onClick={() => setTab('settle')}>Расселение</button>
        </div>
      </div>
      {tab === 'roster' ? <Roster /> : <div className="page"><Settlement /></div>}
    </>
  )
}
import { useEffect, useState } from 'react'

export default function Settlement() {
  const [d, setD] = useState(null)
  const [err, setErr] = useState('')
  const [q, setQ] = useState('')

  useEffect(() => {
    fetch('http://localhost:3001/api/settlement')
      .then((r) => r.json())
      .then(setD)
      .catch(() => setErr('Сервер не запущен. Запусти node server.js в папке server.'))
  }, [])

  if (err) return <div className="note">{err}</div>
  if (!d) return <div className="note">Загрузка...</div>

  const free = d.buildings.reduce((s, b) => s + b.beds - b.occupied, 0)
  const found = q.length > 1
    ? d.placed.filter((p) => p.full_name.toLowerCase().includes(q.toLowerCase())).slice(0, 6)
    : []
  const reasons = {}
  d.unplaced.forEach((u) => { reasons[u.reason] = (reasons[u.reason] || 0) + 1 })

  return (
    <div>
      <h1>Расселение</h1>
      <div className="sub">Кто где живёт и кому не хватило места</div>

      <div className="stats">
        <div className="stat hot"><b>{d.placed.length}</b>расселено</div>
        <div className="stat"><b>{d.unplaced.length}</b>не хватило места</div>
        <div className="stat"><b>{free}</b>свободных коек</div>
      </div>

      <div className="panel">
        <h3>Занятость корпусов</h3>
        {d.buildings.map((b) => (
          <div className="bld" key={b.building}>
            <span className="lb">{b.building}</span>
            <div className="track"><div className="fill" style={{ width: (100 * b.occupied) / b.beds + '%' }} /></div>
            <span className="v">{b.occupied} / {b.beds}{b.repair ? ' (ремонт: ' + b.repair + ')' : ''}</span>
          </div>
        ))}
      </div>

      <div className="panel">
        <h3>Где живёт человек</h3>
        <div className="filters">
          <input placeholder="Введи фамилию" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        {found.map((p) => (
          <div key={p.tab_no} style={{ marginBottom: 10 }}>
            <b>{p.full_name}</b>: комната {p.room}
            <div className="note" style={{ marginTop: 2 }}>Почему: {p.reason}</div>
          </div>
        ))}
      </div>

      <div className="panel">
        <h3>Кому не хватило места</h3>
        {Object.entries(reasons).map(([k, v]) => (
          <div key={k} style={{ marginBottom: 8 }}><b>{v}</b> чел.: {k}</div>
        ))}
      </div>
    </div>
  )
}
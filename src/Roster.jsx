import { useEffect, useState } from 'react'

const DEMO = [
  { tab_no: 1001, full_name: 'Алиев Бекзат', camp: 'Пионерский', shift: 'Дневная', position: 'Инженер', on_shift: true },
  { tab_no: 1002, full_name: 'Омурзаков Тимур', camp: 'Пионерский', shift: 'Дневная', position: 'Инженер', on_shift: false },
  { tab_no: 1003, full_name: 'Сыдыкова Айгерим', camp: 'Пионерский', shift: 'Дневная', position: 'Диспетчер транспорта', on_shift: true },
  { tab_no: 1004, full_name: 'Касымов Руслан', camp: 'Лагерь 2700', shift: 'Ночная', position: 'Горняк', on_shift: true },
  { tab_no: 1005, full_name: 'Жумабаев Нурлан', camp: 'Лагерь 2700', shift: 'Ночная', position: 'Горняк', on_shift: false },
  { tab_no: 1006, full_name: 'Иманалиев Эрлан', camp: 'Лагерь 2700', shift: 'Дневная', position: 'Бурильщик', on_shift: true },
  { tab_no: 1007, full_name: 'Токтогулова Алина', camp: 'Пионерский', shift: 'Дневная', position: 'Повар', on_shift: false },
  { tab_no: 1008, full_name: 'Абдыкадыров Марат', camp: 'Пионерский', shift: 'Ночная', position: 'Электрик', on_shift: true },
]

export default function App() {
  const [rows, setRows] = useState(DEMO)
  const [demo, setDemo] = useState(true)
  const [q, setQ] = useState('')
  const [camp, setCamp] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetch('http://localhost:3001/api/employees')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d) && d.length) {
          setRows(d)
          setDemo(false)
        }
      })
      .catch(() => {})
  }, [])

  const camps = [...new Set(rows.map((r) => r.camp))]
  const list = rows.filter(
    (r) =>
      r.full_name.toLowerCase().includes(q.toLowerCase()) &&
      (!camp || r.camp === camp) &&
      (!status || (status === 'on' ? r.on_shift : !r.on_shift))
  )
  const onCount = rows.filter((r) => r.on_shift).length

  return (
    <div className="page">
      <div className="top">
        <span>РАЗРАБОТКА ПРОДУКТА</span>
        <span>КЕЙС-ЧЕМПИОНАТ</span>
      </div>
      <h1>Кто на вахте</h1>
      <div className="sub">Платформа для вахтовых лагерей «Альянс Алтын»</div>

      <div className="stats">
        <div className="stat hot"><b>{rows.length}</b>всего сотрудников</div>
        <div className="stat"><b>{onCount}</b>на вахте</div>
        <div className="stat"><b>{rows.length - onCount}</b>дома</div>
      </div>

      <div className="filters">
        <input placeholder="Поиск по фамилии" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={camp} onChange={(e) => setCamp(e.target.value)}>
          <option value="">Все лагеря</option>
          {camps.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Все</option>
          <option value="on">На вахте</option>
          <option value="off">Дома</option>
        </select>
      </div>

      <div className="tablebox">
        <table>
          <thead>
            <tr><th>Таб. №</th><th>ФИО</th><th>Лагерь</th><th>Смена</th><th>Должность</th><th>Статус</th></tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.tab_no}>
                <td>{r.tab_no}</td>
                <td>{r.full_name}</td>
                <td>{r.camp}</td>
                <td>{r.shift}</td>
                <td>{r.position}</td>
                <td><span className={'badge ' + (r.on_shift ? 'on' : 'off')}>{r.on_shift ? 'На вахте' : 'Дома'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {demo && <div className="note">Показаны демо-данные: база данных пока не подключена.</div>}
    </div>
  )
}
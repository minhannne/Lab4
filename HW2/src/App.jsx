import { NavLink, Outlet, Route, Routes, useParams } from 'react-router'
import AppealForm from './AppealForm.jsx'
import AppealSlaCountdown from './AppealSlaCountdown.jsx'
import useAppealSlaTimer from './useAppealSlaTimer.js'

function getDemoDeadline(playerID) {
  const key = `hw2:sla:${playerID}`
  const saved = Number(localStorage.getItem(key))

  if (Number.isFinite(saved) && saved > 0) {
    return saved
  }

  const deadlineMs = Date.now() + 2 * 60_000
  localStorage.setItem(key, String(deadlineMs))
  return deadlineMs
}

const players = [
  { id: 'himass', name: 'Himass', deadlineMs: getDemoDeadline('himass') },
  { id: 'tanvuu', name: 'TanVuu', deadlineMs: getDemoDeadline('tanvuu') },
]

function DossierLayout() {
  return (
    <main>
      <h1>Hồ sơ tuyển thủ</h1>

      <nav aria-label="Chọn tuyển thủ">
        <ul>
          {players.map((player) => (
            <li key={player.id}>
              <NavLink to={`/dossier/${player.id}`}>{player.name}</NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <Outlet />
    </main>
  )
}

function DossierDetail() {
  const { playerID } = useParams()
  const player = players.find((entry) => entry.id === playerID)
  const remainingMs = useAppealSlaTimer(player?.deadlineMs ?? 0)

  if (!player) {
    return <p role="alert">404: Không tìm thấy tuyển thủ.</p>
  }

  return (
    <>
      <dl>
        <dt>Tuyển thủ</dt>
        <dd>{player.name}</dd>
        <dt>Mã hồ sơ</dt>
        <dd>{player.id}</dd>
      </dl>

      <AppealSlaCountdown remainingMs={remainingMs} />
      <AppealForm
        key={player.id}
        deadlineMs={player.deadlineMs}
        isExpired={remainingMs === 0}
      />
    </>
  )
}
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<NavLink to="/dossier">Xem hồ sơ tuyển thủ</NavLink>} />
      <Route path="/dossier" element={<DossierLayout />}>
        <Route index element={<p>Chọn một tuyển thủ để xem hồ sơ.</p>} />
        <Route path=":playerID" element={<DossierDetail />} />
      </Route>
    </Routes>
  )
}
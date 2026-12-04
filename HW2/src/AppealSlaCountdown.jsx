export default function AppealSlaCountdown({ remainingMs }) {
  const totalSeconds = Math.ceil(remainingMs / 1000)

  if (totalSeconds === 0) {
    return <p>Đã hết hạn kháng cáo.</p>
  }

  const minutes = Math.floor(totalSeconds / 60)
  const seconds = String(totalSeconds % 60).padStart(2, '0')

  return <p>Thời gian kháng cáo còn lại: {minutes}:{seconds}</p>
}
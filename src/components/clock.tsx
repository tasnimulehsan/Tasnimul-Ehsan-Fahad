'use client'
import { useEffect, useState } from 'react'

export function KhulnaClock() {
  const [now, setNow] = useState<string>('')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    })
    const tick = () => setNow(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="clock" aria-label="Local time in Khulna, Bangladesh">
      <span className="dot" aria-hidden />
      KHULNA, BD&nbsp;&nbsp;<b>{now || '--:--:--'}</b>
    </div>
  )
}

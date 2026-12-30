'use client'
import { useState } from 'react'

export default function Cerere() {
  const [sent, setSent] = useState(false)
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }
  if (sent) return <div className="container"><h1>Cerere trimisă!</h1><p>Te contactăm în 24h cu 2-3 opțiuni potrivite.</p></div>
  return (
    <div className="container">
      <h1>Cere îngrijire</h1>
      <form onSubmit={handleSubmit} style={{maxWidth: 500}}>
        <label>Nume familie</label>
        <input required />
        <label>Oraș / Localitate</label>
        <input required placeholder="ex: Cluj-Napoca, sector 3" />
        <label>Tip îngrijire</label>
        <select>
          <option>Companie zilnică</option>
          <option>Îngrijire medicală</option>
          <option>Noapte</option>
          <option>Post-spitalizare</option>
        </select>
        <label>Ore / săptămână</label>
        <input type="number" min="4" defaultValue="20" />
        <label>Telefon</label>
        <input type="tel" required />
        <button className="btn" type="submit">Trimite cerere</button>
      </form>
    </div>
  )
}

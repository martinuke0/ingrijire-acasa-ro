const caregivers = [
  { id: 1, name: 'Maria Popescu', city: 'Cluj-Napoca', experience: '8 ani', skills: 'Îngrijire medicală, kinetoterapie', rate: '45 RON/oră', rating: 4.9 },
  { id: 2, name: 'Ion Ionescu', city: 'Iași', experience: '5 ani', skills: 'Companie, igienă, administrare medicamente', rate: '35 RON/oră', rating: 4.7 },
  { id: 3, name: 'Elena Dumitru', city: 'Timișoara', experience: '12 ani', skills: 'Demență, post-operator, noapte', rate: '50 RON/oră', rating: 4.8 },
  { id: 4, name: 'Andrei Vasile', city: 'Brașov', experience: '6 ani', skills: 'Mobilitate, preparare mese', rate: '40 RON/oră', rating: 4.6 },
]

export default function Ingrijitori() {
  return (
    <div className="container">
      <h1>Îngrijitori disponibili</h1>
      <p>Verificați, cu referințe. Filtrează după oraș în producție.</p>
      <div className="grid">
        {caregivers.map(c => (
          <div key={c.id} className="card">
            <h3>{c.name}</h3>
            <p><strong>Oraș:</strong> {c.city}</p>
            <p><strong>Experiență:</strong> {c.experience}</p>
            <p><strong>Competențe:</strong> {c.skills}</p>
            <p><strong>Tarif:</strong> {c.rate}</p>
            <p>⭐ {c.rating}</p>
            <button className="btn" style={{marginTop: '1rem'}}>Rezervă</button>
          </div>
        ))}
      </div>
    </div>
  )
}

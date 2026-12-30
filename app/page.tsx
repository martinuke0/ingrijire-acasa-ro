import Link from 'next/link'

export default function Home() {
  return (
    <>
      <header>
        <div className="container">
          <strong>Îngrijire Acasă RO</strong>
          <nav>
            <Link href="/ingrijitori">Îngrijitori</Link>
            <Link href="/cerere">Cere îngrijire</Link>
            <Link href="/action-plan">Plan de acțiune</Link>
          </nav>
        </div>
      </header>
      <section className="hero">
        <div className="container">
          <h1>Îngrijire la domiciliu, organizată</h1>
          <p>România îmbătrânește rapid. Doar 0,23% dintre vârstnici primesc îngrijiri finanțate de stat. Conectăm familiile cu îngrijitori verificați – local, rapid, transparent.</p>
          <br />
          <Link href="/cerere" className="btn">Cere îngrijire acum</Link>
        </div>
      </section>
      <main className="container">
        <h2>De ce acum?</h2>
        <div className="grid">
          <div className="card">
            <h3>Cerere uriașă</h3>
            <p>~4.1 milioane persoane 65+, multe singure. Familia emigrează, îngrijirea cade pe rude sau pe nimeni.</p>
          </div>
          <div className="card">
            <h3>Ofertă fragmentată</h3>
            <p>~250 furnizori acreditați. Tarife mici de decontare, acoperire slabă în orașe secundare și rural.</p>
          </div>
          <div className="card">
            <h3>Profit clar</h3>
            <p>Comision 15-20% pe ore rezervate sau abonament lunar pentru îngrijitori. Piață în creștere constantă.</p>
          </div>
        </div>
      </main>
    </>
  )
}

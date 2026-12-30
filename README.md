# Îngrijire Acasă RO

Platformă simplă de matching pentru îngrijire la domiciliu în România.

## Problema
- Populație care îmbătrânește rapid (~19% peste 65 de ani).
- Doar 0.23% primesc îngrijiri finanțate de stat.
- Ofertă fragmentată, mai ales în orașe secundare și rural.
- Familii emigrate nu pot îngriji local.

## Soluția
Marketplace care conectează familii cu îngrijitori verificați. Transparent, local, rapid.

## Model de profit
- Comision 15-20% pe ore rezervate, sau
- Abonament lunar îngrijitori (99-149 RON) + comision mic.
- Lead gen pentru agenții de îngrijire.

## Cum să pornești (practic)
1. Clonează și rulează local: `npm install && npm run dev`
2. Înlocuiește datele mock din `/app/ingrijitori/page.tsx` cu îngrijitori reali.
3. Deploy pe Vercel: conectează repo-ul GitHub.
4. Promovează în grupuri Facebook locale + OLX.
5. Primele 10 rezervări = validare.

## Arhitectură
- Next.js 14 App Router + TypeScript
- CSS simplu (fără framework greu)
- Date mock → înlocuiești cu Supabase / Postgres când crești
- KISS: un singur repo, deploy în 5 minute

## Legal / Conformitate
- Platformă de intermediere, nu angajator.
- Contract clar cu ambele părți.
- GDPR: consimțământ explicit pe formulare.
- Verificare minimă: telefon + referințe.

## Extensii ușoare
- Plată online (Stripe / local)
- Calendar rezervări
- Rating + recenzii
- Notificări WhatsApp

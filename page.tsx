'use client'
import { useState } from 'react'

const securityFeatures = [
  { icon: '◎', label: 'Charte signée', desc: '100% des membres ont signé la charte d\'entrée', color: '#5EC98A', status: 'Actif' },
  { icon: '⬡', label: 'Signalement anonyme', desc: '3 signalements → alerte automatique au créateur', color: '#5AAEE8', status: 'Actif' },
  { icon: '◈', label: 'Pseudonymat', desc: 'Disponible dans les Cercles sensibles', color: '#9B7FEA', status: 'Actif' },
  { icon: '▸', label: 'Cercle Protect', desc: 'Remboursement auto des 30 derniers jours', color: '#BFA87A', status: 'Actif' },
  { icon: '⬟', label: 'Export RGPD', desc: 'Membres peuvent exporter leurs données à tout moment', color: '#4EC8B8', status: 'Actif' },
  { icon: '◆', label: 'Zéro publicité', desc: 'Aucune donnée vendue. Jamais. Contractuellement.', color: '#5EC98A', status: 'Garanti' },
]

export default function SecuritePage() {
  const [reports, setReports] = useState([
    { id: 1, target: 'Antoine V.', reason: 'Démarchage commercial non sollicité', time: 'Il y a 3h', status: 'pending' },
    { id: 2, target: 'Inconnu', reason: 'Partage de contenu inapproprié', time: 'Il y a 2j', status: 'resolved' },
  ])
  const [exportDone, setExportDone] = useState(false)

  const resolveReport = (id: number) => {
    setReports(r => r.map(rep => rep.id === id ? { ...rep, status: 'resolved' } : rep))
  }

  return (
    <div style={{ padding: '40px 48px', maxWidth: 920 }}>
      <div className="fade-up" style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>Sécurité</h1>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(94,201,138,0.1)', border: '1px solid rgba(94,201,138,0.2)',
            borderRadius: 20, padding: '4px 12px',
          }}>
            <span style={{ color: '#5EC98A', fontSize: 12 }}>◉</span>
            <span style={{ fontSize: 12, color: '#5EC98A', fontWeight: 600 }}>Communauté protégée</span>
          </div>
        </div>
        <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Modération, données et confiance — tout en un seul endroit</p>
      </div>

      {/* Security grid */}
      <div className="fade-up-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 32 }}>
        {securityFeatures.map((f, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 18, color: f.color }}>{f.icon}</span>
              <span style={{
                fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                color: f.color, background: f.color + '1A', border: `1px solid ${f.color}33`,
                padding: '2px 8px', borderRadius: 20,
              }}>{f.status}</span>
            </div>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{f.label}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Reports */}
      <div className="fade-up-2" style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 14 }}>
          Signalements
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {reports.map(r => (
            <div key={r.id} style={{
              background: 'var(--surface)',
              border: `1px solid ${r.status === 'pending' ? 'rgba(224,85,85,0.3)' : 'var(--border)'}`,
              borderRadius: 14, padding: '18px 22px', opacity: r.status === 'resolved' ? 0.6 : 1,
              boxShadow: r.status === 'pending' ? '0 0 20px rgba(224,85,85,0.08)' : 'none',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 6 }}>
                    <span style={{
                      fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
                      color: r.status === 'pending' ? '#E05555' : '#5EC98A',
                      background: (r.status === 'pending' ? '#E05555' : '#5EC98A') + '1A',
                      border: `1px solid ${(r.status === 'pending' ? '#E05555' : '#5EC98A')}33`,
                      padding: '2px 8px', borderRadius: 20,
                    }}>
                      {r.status === 'pending' ? 'En attente' : 'Résolu'}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.time}</span>
                  </div>
                  <div style={{ fontSize: 14, marginBottom: 3 }}>
                    Signalement contre <strong>{r.target}</strong>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{r.reason}</div>
                </div>
                {r.status === 'pending' && (
                  <div style={{ display: 'flex', gap: 8, marginLeft: 16 }}>
                    <button
                      onClick={() => resolveReport(r.id)}
                      style={{
                        padding: '7px 14px', borderRadius: 8, fontSize: 12, cursor: 'pointer',
                        background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)',
                        fontFamily: 'DM Sans, sans-serif',
                      }}
                    >Résoudre</button>
                    <button style={{
                      padding: '7px 14px', borderRadius: 8, fontSize: 12, cursor: 'pointer',
                      background: '#E05555', border: 'none', color: 'white',
                      fontFamily: 'DM Sans, sans-serif',
                    }}>Exclure</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RGPD Export */}
      <div className="fade-up-3" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '22px 24px' }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>Export des données (RGPD)</div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.6 }}>
          Exportez l'intégralité des données de votre communauté — membres, messages, transactions. Format JSON + CSV.
        </div>
        {!exportDone ? (
          <button
            onClick={() => setExportDone(true)}
            style={{
              padding: '10px 20px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer',
              background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >Demander l'export complet →</button>
        ) : (
          <div style={{
            background: 'rgba(94,201,138,0.1)', border: '1px solid rgba(94,201,138,0.2)',
            borderRadius: 10, padding: '12px 16px', color: '#5EC98A', fontSize: 13, fontWeight: 600,
            display: 'inline-flex', alignItems: 'center', gap: 8,
          }}>
            ◉ Export en cours — lien envoyé par email dans 5 minutes
          </div>
        )}
      </div>
    </div>
  )
}

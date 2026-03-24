'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { supabase } from '@/lib/supabase'

const NAV = [
  { href: '/dashboard', icon: '◎', label: 'Pulse' },
  { href: '/dashboard/membres', icon: '⬡', label: 'Membres' },
  { href: '/dashboard/cercles', icon: '◌', label: 'Cercles' },
  { href: '/dashboard/live', icon: '▸', label: 'Live Intime' },
  { href: '/dashboard/capsule', icon: '◈', label: 'Capsule' },
  { href: '/dashboard/bridge', icon: '⬟', label: 'Bridge' },
  { href: '/dashboard/securite', icon: '◆', label: 'Sécurité', alert: true },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!loading && !user) router.push('/auth')
  }, [user, loading, router])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/auth')
  }

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', color: 'var(--accent)', fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800 }}>
      ◎ Chargement...
    </div>
  )

  if (!user) return null

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Sidebar */}
      <aside style={{
        width: 220, minHeight: '100vh',
        background: 'var(--surface)',
        borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        padding: '24px 0',
        position: 'fixed', top: 0, left: 0, zIndex: 10,
      }}>
        <div style={{ padding: '0 20px 24px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: 'var(--accent)' }}>
            ◎ Cercle
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3, letterSpacing: '0.06em' }}>
            Communauté Privée
          </div>
        </div>

        <nav style={{ padding: '14px 10px', flex: 1 }}>
          {NAV.map(item => {
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '9px 12px', borderRadius: 10,
                  background: isActive ? 'rgba(191,168,122,0.1)' : 'transparent',
                  color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                  cursor: 'pointer', fontSize: 13,
                  fontWeight: isActive ? 600 : 400,
                  transition: 'all 0.15s', marginBottom: 2,
                }}>
                  <span style={{ fontSize: 15, opacity: isActive ? 1 : 0.5 }}>{item.icon}</span>
                  {item.label}
                  {item.alert && (
                    <div style={{
                      marginLeft: 'auto', width: 7, height: 7, borderRadius: '50%',
                      background: 'var(--red)', boxShadow: '0 0 6px var(--red)',
                    }} />
                  )}
                </div>
              </Link>
            )
          })}
        </nav>

        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(191,168,122,0.15)',
              border: '1.5px solid rgba(191,168,122,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700, color: 'var(--accent)',
            }}>
              {user.email?.[0]?.toUpperCase()}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>
                {user.email?.split('@')[0]}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Créateur</div>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            style={{
              width: '100%', padding: '8px', borderRadius: 8,
              background: 'transparent', border: '1px solid var(--border)',
              color: 'var(--text-muted)', fontSize: 12, cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            Se déconnecter
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ marginLeft: 220, flex: 1, overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  )
}

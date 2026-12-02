import { useEffect, useState } from 'react'
import { useApp } from '../store/app'
import { site } from '../data/site'
import { stopMusic } from '../lib/audio'

/**
 * "Dhaba Radio" — Punjabi playlists streamed through Spotify's official embed.
 * No API key needed. Listeners logged in to Spotify hear full tracks;
 * everyone else gets 30-second previews (Spotify's rule, not ours).
 *
 * The iframe is only created the first time the radio is opened, and it stays
 * mounted when the panel is hidden so the music keeps playing while you browse.
 */
export default function DhabaRadio() {
  const radioOpen = useApp((s) => s.radioOpen)
  const set = useApp((s) => s.set)
  const [mounted, setMounted] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!radioOpen) return
    setMounted(true)
    // don't play the synth bhangra on top of Spotify
    if (useApp.getState().musicOn) {
      stopMusic()
      set({ musicOn: false })
    }
  }, [radioOpen, set])

  useEffect(() => {
    if (!radioOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && set({ radioOpen: false })
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [radioOpen, set])

  if (!mounted) return null
  const playlist = site.playlists[active]

  return (
    <section
      className={`glass fixed inset-x-4 top-20 z-40 rounded-2xl p-3 transition duration-300 sm:left-auto sm:right-6 sm:w-[360px] ${
        radioOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
      }`}
      aria-label="Dhaba Radio"
      aria-hidden={!radioOpen}
    >
      <header className="mb-2 flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg leading-none text-turmeric">Dhaba Radio</h2>
          <p className="mt-1 text-[11px] text-cream/50">Punjabi hits via Spotify</p>
        </div>
        <button
          onClick={() => set({ radioOpen: false })}
          className="rounded-full px-2 py-1 text-xs font-bold text-cream/60 hover:text-cream"
          aria-label="Hide Dhaba Radio (music keeps playing)"
          title="Hide — music keeps playing"
        >
          Hide
        </button>
      </header>

      {site.playlists.length > 1 && (
        <div className="mb-2 flex gap-1.5 overflow-x-auto" role="tablist" aria-label="Playlists">
          {site.playlists.map((p, i) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold transition ${
                i === active ? 'border-turmeric bg-turmeric text-charcoal' : 'border-cream/15 text-cream/70 hover:text-turmeric'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      <iframe
        key={playlist.id}
        title={`Spotify playlist: ${playlist.label}`}
        src={`https://open.spotify.com/embed/playlist/${playlist.id}?utm_source=generator&theme=0`}
        className="block h-[352px] w-full rounded-xl border-0 max-sm:h-[232px]"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        tabIndex={radioOpen ? 0 : -1}
      />
      <p className="mt-2 text-center text-[10px] text-cream/40">Log in to Spotify in this browser for full songs</p>
    </section>
  )
}

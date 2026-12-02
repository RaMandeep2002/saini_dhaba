/**
 * Business details in one place. Edit here; every section reads from this file.
 * (index.html also holds a copy for SEO/JSON-LD — keep them in sync.)
 */
export const site = {
  name: 'Saini Dhaba',
  tagline: 'Highway ka asli swaad',
  welcomeGurmukhi: 'ਜੀ ਆਇਆਂ ਨੂੰ',
  rating: 4.3,
  reviewCount: 113,
  priceRange: '₹200–400 per person',
  address: {
    line1: 'Saini Dhaba, Daun',
    line2: 'Sahibzada Ajit Singh Nagar (Mohali)',
    line3: 'Punjab 160055',
  },
  hours: 'Open daily · closes 11:30 PM',
  phoneDisplay: '090419 56608',
  phoneTel: '+919041956608',
  /** WhatsApp number in international format without "+" (used for cart orders & reservations). */
  whatsapp: '919041956608',
  mapsQuery: 'Saini Dhaba, Daun, Mohali, Punjab 160055',
  /** Set to a Zomato / Swiggy / own ordering link when available. Empty → orders go via WhatsApp. */
  orderOnlineUrl: '',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/', icon: 'instagram' },
    { label: 'Facebook', href: 'https://facebook.com/', icon: 'facebook' },
    { label: 'Google reviews', href: 'https://www.google.com/maps/search/?api=1&query=Saini+Dhaba+Daun+Mohali', icon: 'google' },
  ] as const,
  /**
   * "Dhaba Radio" — Spotify playlists shown in the music player.
   * To add your own: in Spotify, Share → Copy link → paste the ID after /playlist/.
   */
  playlists: [
    { id: '37i9dQZF1DX5cZuAHLNjGz', label: 'Punjabi 101' },
    { id: '37i9dQZF1DWXVJK4aT7pmk', label: 'Hot Hits Punjabi' },
  ],
}

export const links = {
  call: `tel:${site.phoneTel}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`,
  mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=15&output=embed`,
  whatsapp: (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
  reserve: () =>
    `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      'Sat Sri Akal! I would like to reserve a table at Saini Dhaba.\nName:\nDate & time:\nNumber of guests:',
    )}`,
}

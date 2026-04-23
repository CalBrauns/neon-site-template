export const config = {
  // ── Brand ────────────────────────────────────────────────
  logo:       '👾',
  nameWord1:  'CLIENT',
  nameWord2:  'NAME',
  footerTagline: 'Your business tagline here,\none line at a time.',
  copyright:  '© 2025 CLIENT NAME',

  // ── Hero ─────────────────────────────────────────────────
  heroLabel:   '★ ★ ★   WELCOME   ★ ★ ★',
  heroServices: 'SERVICE ONE · SERVICE TWO · SERVICE THREE',
  heroSub:     'EST. 2025',
  heroCTAs: [
    { label: 'PRIMARY CTA',   to: '/menu',  style: 'btn-neon-green' },
    { label: 'SECONDARY CTA', to: '/order', style: 'btn-neon-purple' },
  ],

  // ── Feature cards ────────────────────────────────────────
  features: [
    { icon: '⭐', title: 'FEATURE ONE',   desc: 'Describe your first key offering in one or two sentences.',  neonClass: 'neon-green',  borderClass: 'border-neon-green'  },
    { icon: '🔥', title: 'FEATURE TWO',   desc: 'Describe your second key offering in one or two sentences.', neonClass: 'neon-purple', borderClass: 'border-neon-purple' },
    { icon: '💡', title: 'FEATURE THREE', desc: 'Describe your third key offering in one or two sentences.',  neonClass: 'neon-blue',   borderClass: 'border-neon-blue'   },
    { icon: '🎯', title: 'FEATURE FOUR',  desc: 'Describe your fourth key offering in one or two sentences.', neonClass: 'neon-red',    borderClass: 'border-neon-red'    },
  ],

  // ── CTA strip ────────────────────────────────────────────
  ctaEyebrow: 'READY TO GET STARTED?',
  ctaHeading: 'Your Call To Action Heading Goes Here',
  ctaButtons: [
    { label: 'FIND US',    to: '/location', style: 'btn-neon-blue' },
    { label: 'SEE MORE',   to: '/gallery',  style: 'btn-neon-red'  },
  ],

  // ── Contact ──────────────────────────────────────────────
  address:        '123 Your Street, Suite 1',
  hours: {
    weekday:      'Mon–Fri: 9am – 5pm',
    weekend:      'Sat–Sun: Closed',
  },
  email:          'hello@yourclient.com',

  // ── Nav links ────────────────────────────────────────────
  nav: [
    { to: '/',         label: 'HOME'     },
    { to: '/menu',     label: 'MENU'     },
    { to: '/order',    label: 'ORDER'    },
    { to: '/gallery',  label: 'GALLERY'  },
    { to: '/reviews',  label: 'REVIEWS'  },
    { to: '/location', label: 'LOCATION' },
  ],
}

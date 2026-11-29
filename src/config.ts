/** Single source for contact and business settings. */

export const SITE_URL = 'https://arthurdouillard.eu'

export const CONTACT_EMAIL = 'arthur.douillard85@gmail.com'

/** true: show the daily rate; false: show "on quote". */
export const SHOW_RATE = true

export const DAILY_RATE_EUR = 250

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/arthur-douillard-280894235/',
  github: 'https://github.com/arthurdouillard85',
  gitlab: 'https://gitlab.com/arthurdouillard85',
} as const

export const LEGAL = {
  name: 'Arthur Douillard',
  siret: '13339202700016',
  address: {
    street: "13 route de l'Hommetière",
    postalCode: '44116',
    city: 'Vieillevigne',
    country: 'France',
  },
  // TODO: vérifier l'adresse sur https://vercel.com/legal/privacy-policy avant la mise en ligne.
  host: {
    name: 'Vercel Inc.',
    address: '440 N Barranca Avenue #4133, Covina, CA 91723, United States',
    url: 'https://vercel.com',
  },
} as const

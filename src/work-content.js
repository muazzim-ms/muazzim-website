// All work experience copy lives here.
//
// - Highlights made with draft('…') are hidden. To see their placeholders while
//   running locally, change SHOW_DRAFTS in work.js.
// - To publish a highlight, replace draft('…') with a filled-in object:
//
//   {
//     slug: 'lottiefiles-design-system',      // the link: muazzim.com/#case/<slug>
//     title: 'Name of the project',
//     role: 'One line on what you did',
//     year: '2023',
//     media: { video: '/work/clip.mp4', poster: '/work/clip.webp', alt: 'What the clip shows' },
//     context: 'One or two sentences on what this is',
//     team: ['1 PM', '2 engineers'],
//     tools: ['Figma', 'Lottie Creator'],
//     problem: { claim: 'The problem as one statement', body: '40 to 60 words', media: null },
//     did:     { claim: 'What you did as one statement', body: '40 to 60 words', media: null },
//     impact:  { claim: 'What changed as one statement', body: '40 to 60 words', media: null },
//   }
//
//   `media` also accepts a still: { image: '/work/still.webp', alt: '…' }
//
// - A highlight with an `href` opens that live project instead of a case study.
//   It only needs title, role, media and href. Remove the href once the case
//   study is written.

const draft = (slug) => ({
  slug,
  draft: true,
  title: 'Highlight title',
  role: 'Your part in it, in one line',
  year: 'Year',
  media: null,
  context: 'One or two sentences on what this project is and who it is for.',
  team: ['Who you worked with'],
  tools: ['Tools you used'],
  problem: {
    claim: 'The problem, written as one clear statement.',
    body: 'What was hard, slow or broken, and who felt it. Aim for 40 to 60 words.',
    media: null,
  },
  did: {
    claim: 'What you did about it, in one statement.',
    body: 'Your own decisions and work, from research to shipping. Aim for 40 to 60 words.',
    media: null,
  },
  impact: {
    claim: 'What changed once it shipped.',
    body: 'A number if you have one. If not, what became different for users or the team.',
    media: null,
  },
})

export const work = {
  rekakod: {
    name: 'Rekakod',
    logo: '/logos/rekakod.png',
    summary: 'UX consulting for growing companies and agencies, with clients in oil & gas, utilities, agrotech and AI. Also teaching Malaysian designers through YouTube and bootcamps.',
    highlights: [
      {
        slug: 'telaga',
        title: 'Telaga',
        role: 'A production dashboard for offshore oil and gas teams, with an AI assistant that flags problems and suggests next steps. Redesigned from client work as a working prototype with fictional data.',
        href: 'https://telaga-ai.rekakodstudio.com',
        media: {
          video: '/work/telaga.mp4',
          poster: '/work/telaga.webp',
          alt: 'Telaga in use: the overview, an urgent alert, the well map, tasks and the pipeline network',
        },
      },
      draft('rekakod-2'),
    ],
  },
  caterspot: {
    name: 'CaterSpot',
    logo: '/logos/caterspot.jpeg',
    summary: 'Led UX across all four products, from the customer Marketplace to the internal Admin app, and owned the full rebrand.',
    highlights: [draft('caterspot-1'), draft('caterspot-2')],
  },
  lottiefiles: {
    name: 'LottieFiles',
    logo: '/logos/lottiefiles.png',
    summary: 'Led the design system, building 2,000+ Figma components that sped up the whole design team. Also designed Lottie Portfolio, an editor for showing the process behind motion design.',
    highlights: [draft('lottiefiles-1'), draft('lottiefiles-2')],
  },
  vanna: {
    name: 'Vanna',
    logo: '/logos/vanna.png',
    summary: "Led design across Vanna's products and co-designed Learnreel, a short-form video learning app, from user research to launch.",
    highlights: [],
  },
  dyson: {
    name: 'Dyson',
    logo: '/logos/dyson.png',
    summary: "Created the design system for Dyson's web apps and Tableau dashboards, designed in Figma and built with Angular.",
    highlights: [],
  },
  paytern: {
    name: 'Paytern',
    logo: '/logos/paytern.jpg',
    summary: 'Designed the UI of the PayPark, PayZakat and T-Kits Android apps, and improved bus and museum e-ticketing.',
    highlights: [],
  },
  kuhosu: {
    name: 'Kuhosu Studio',
    logo: '/logos/kuhosu.png',
    summary: 'Led 8 developers building MPKApps, ePerumahan Johor and Sistem Permit MDT, and taught programming.',
    highlights: [],
  },
}

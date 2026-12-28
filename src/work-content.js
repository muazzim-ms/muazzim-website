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
    summary: 'UX consulting for growing companies and agencies building products that scale. Delivered client projects for a national oil & gas company, a national utilities company, agrotech, AI companies, a training provider and more. Also run a YouTube channel teaching Malaysian designers, and bootcamps that help people transition into UI/UX design.',
    highlights: [draft('rekakod-1'), draft('rekakod-2')],
  },
  caterspot: {
    name: 'CaterSpot',
    logo: '/logos/caterspot.jpeg',
    summary: 'Led UX design across all four CaterSpot products: the customer Marketplace, Meal Plan app, Vendor Management app and internal Admin app. Owned the rebrand and carried the new identity through every product surface. Redesigned the meal plan calendar, and made caterers easier to find and compare through new search and caterer pages.',
    highlights: [draft('caterspot-1'), draft('caterspot-2')],
  },
  lottiefiles: {
    name: 'LottieFiles',
    logo: '/logos/lottiefiles.png',
    summary: "Led the design system initiative: audited the product UI and built 2,000+ Figma components, speeding up the whole design team's workflow. Designed Lottie Portfolio, an editor that lets designers and companies show the process behind their motion design. Redesigned the homepage around featured animations, and the IconScout login and signup flow.",
    highlights: [draft('lottiefiles-1'), draft('lottiefiles-2')],
  },
  vanna: {
    name: 'Vanna',
    logo: '/logos/vanna.png',
    summary: "Led design across Vanna's products and set up and managed the product design system. Co-designed Learnreel, a personalised short-form video learning app, from user research through launch, and connected it to Vanna's career platform.",
    highlights: [],
  },
  dyson: {
    name: 'Dyson',
    logo: '/logos/dyson.png',
    summary: "Created the design system for Dyson's web application interfaces and Tableau dashboard visuals, designed in Figma and built with Angular Material. Joined as a Frontend Web Developer, designing and building the UI of Partner Control Tower, a new application.",
    highlights: [],
  },
  paytern: {
    name: 'Paytern',
    logo: '/logos/paytern.jpg',
    summary: 'Designed the UI for the PayPark, PayZakat and T-Kits Android apps, and integrated the BillPlz API for online payments in PayZakat. Improved the UX of a bus e-ticketing iOS app and a museum e-ticketing system.',
    highlights: [],
  },
  kuhosu: {
    name: 'Kuhosu Studio',
    logo: '/logos/kuhosu.png',
    summary: 'Led 8 developers building MPKApps, ePerumahan Johor and Sistem Permit MDT, and taught programming courses.',
    highlights: [],
  },
}

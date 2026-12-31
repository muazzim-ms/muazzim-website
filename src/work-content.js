// All work experience copy lives here.
//
// - Only highlights go here, not every project.
// - Highlights made with wip('Project name') show as small tiles you can't open.
// - To publish one, replace wip('…') with a filled-in object:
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
// - Optional extras:
//     headline  a longer title inside the case study
//     href      the live project. With a case study, it becomes a link inside it.
//               Without one, the card opens the project directly, and only needs
//               title, role, media and href.
//     body      can be a list, one item per paragraph
//     tools     shown as icons when the tool is in the Stack section of index.html,
//               spelled the same way. Anything else shows as text.
//     did.parts a list of { title, body, media } shown under "What I did"

const wip = (title) => ({ title, wip: true })

// A silent looping clip in public/work, with its first frame as the poster.
const clip = (name, alt) => ({ video: `/work/${name}.mp4`, poster: `/work/${name}.webp`, alt })

export const work = {
  rekakod: {
    name: 'Rekakod',
    logo: '/logos/rekakod.png',
    summary: 'UX consulting for growing companies and agencies, with clients in oil & gas, utilities, agrotech and AI. Also teaching Malaysian designers through YouTube and bootcamps.',
    highlights: [
      {
        slug: 'telaga',
        title: 'Telaga',
        role: 'An oil and gas production dashboard for engineers and management. Redesigned from my client work, with fictional data.',
        href: 'https://telaga-ai.rekakodstudio.com',
        media: clip('telaga', 'Telaga in use: the overview, an urgent alert, the well map, tasks and the pipeline network'),
        // \u2060 keeps "AI-assisted" on one line.
        headline: 'Telaga: an AI-\u2060assisted oil and gas production dashboard',
        year: ['Dec 2024 – May 2025', 'Rebuilt 2026'],
        context: 'A dashboard for engineers and management to monitor oil and gas production. The original is under NDA, so I redesigned and rebuilt it as Telaga, with fictional data.',
        team: ['Primary designer (me)', 'With Seetru Studio'],
        tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS'],
        problem: {
          claim: 'The software they used was really old, with a lot of limitations.',
          body: 'It is the kind of analytics software that is standard in the industry, but the interface is outdated. Their data was also scattered in different places, so when production dropped, it took them a while to find out why.',
        },
        did: {
          claim: 'This was my first oil and gas project.',
          body: [
            'I was the primary designer. I designed the Overview (Fields Performance), Well Performance, Well Test, VRR, Network Performance, Task Management and alerts, and also the design system.',
            'I had to learn a lot of new things for this project, from terms like VRR and well test to how the oil and gas industry actually works.',
          ],
          parts: [
            {
              title: 'Overview (Fields Performance)',
              body: 'Shows how all the fields are performing and which wells are behind target. The most urgent issue is always at the top.',
              media: clip('telaga-overview', 'Switching the overview to one field, then watching its production live'),
            },
            {
              title: 'Alerts',
              body: 'It is not just a list of notifications. Related alarms are grouped into one issue, with the likely cause, how much oil is lost and what to do next.',
              media: clip('telaga-issue', 'Opening an issue, reading its likely cause and accepting two next steps'),
            },
            {
              title: 'Well Performance, Well Test and VRR',
              body: 'Click a well on the map to see the summary, or open the full page for its performance, well test and VRR (voidage replacement ratio).',
              media: clip('telaga-well', 'Opening a well from the map, then its full page and its well test'),
            },
            {
              title: 'Network Performance',
              body: 'Shows how the platforms and pipelines are connected, with the flow and pressure of each line. If a line is restricted, you can see how much oil is affected.',
              media: clip('telaga-network', 'Selecting a restricted pipeline, then switching to pressure and gas lift'),
            },
            {
              title: 'Task Management',
              body: 'Engineers can accept the suggested next steps as tasks and track them on a board. It can also write the shift handover for them.',
              media: clip('telaga-tasks', 'Accepting three suggested tasks, starting one and writing a shift handover'),
            },
            {
              title: 'Ask AI',
              body: 'I added this one for Telaga, it was not in the original. You can select anything on the screen and ask about it. The AI is simulated for now, it is not connected to a real model yet.',
              media: clip('telaga-ask-ai', 'Picking two things on the page and asking the assistant about both'),
            },
          ],
        },
        impact: {
          claim: 'It has launched, and the client is using it now.',
          body: 'I can\'t share the real screens or numbers because of the NDA, but you can try Telaga yourself. It is a working prototype, not just mockups.',
        },
      },
      wip('Subsurface AI Analyzer'),
      wip('Waterflooding Live Map'),
      wip('OLGA to Animated 3D Well Modelling'),
    ],
  },
  caterspot: {
    name: 'CaterSpot',
    logo: '/logos/caterspot.jpeg',
    summary: 'Led UX across all four products, from the customer Marketplace to the internal Admin app, and owned the full rebrand.',
    highlights: [
      wip('Rebrand and Homepage Redesign'),
      wip('Caterers Page Redesign'),
      wip('Caterer Detail Page Redesign'),
      wip('AI Concierge'),
    ],
  },
  lottiefiles: {
    name: 'LottieFiles',
    logo: '/logos/lottiefiles.png',
    summary: 'Led the design system, building 2,000+ Figma components that sped up the whole design team. Also designed Lottie Portfolio, an editor for showing the process behind motion design.',
    highlights: [
      wip('Leading the Design System'),
      wip('Lottie Portfolio'),
      wip('Website Redesign'),
    ],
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

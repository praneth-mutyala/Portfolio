// Public project content only. Empty stacks and null URLs are hidden.
// A null image displays the neutral screenshot placeholder.
// Add screenshots to src/assets/projects/, import them here, then set image and imageAlt:
// import voyagerScreenshot from '../assets/projects/voyager.webp'
// image: voyagerScreenshot, imageAlt: 'Voyager itinerary view showing a day-by-day plan'
// Images keep their proportions within a 4:3 frame; no cropping is applied.
// Only add githubUrl/liveUrl after verifying project identity and public availability.
// Use attribution for public provenance/contribution notes, not confidential details.

export const projects = [
  {
    id: 'voyager',
    category: 'Generative AI',
    title: 'Voyager',
    description:
      'An AI-powered travel planning application exploring multi-agent workflows and personalized itinerary generation.',
    stack: ['Python', 'LangChain', 'Claude'],
    attribution: null,
    // travel_agents has a different documented stack; its identity as Voyager is unconfirmed.
    githubUrl: null,
    liveUrl: null,
    image: null,
    imageAlt: null,
  },
  {
    id: 'job-match',
    category: 'Applied AI',
    title: 'Job Match',
    description:
      'An intelligent job search application exploring hybrid matching between candidate profiles and job requirements.',
    stack: ['Python', 'FastAPI', 'Expo'],
    attribution: null,
    githubUrl: null,
    liveUrl: null,
    image: null,
    imageAlt: null,
  },
  {
    id: 'cognute',
    category: 'Conversational AI',
    title: 'Cognute',
    description:
      'An AI conversational platform exploring intelligent interactions and backend engineering.',
    // No approved stack, contributions, or public application URL are documented in this repo.
    stack: [],
    attribution: null,
    githubUrl: null,
    liveUrl: null,
    image: null,
    imageAlt: null,
  },
  {
    id: 'time-flex-trader',
    category: 'Machine Learning',
    title: 'Time Flex Trader',
    description:
      'An experimental time-series forecasting project comparing LSTM and Transformer architectures for financial market data.',
    stack: ['Time-series forecasting', 'LSTM', 'Transformers'],
    attribution:
      'The repository README references HiteshReddy28/TimeFlex-Trader; individual contributions are not documented.',
    githubUrl: 'https://github.com/praneth-mutyala/TimeFlex_Trader',
    liveUrl: null,
    image: null,
    imageAlt: null,
  },
]

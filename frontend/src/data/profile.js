// Identity, positioning and contact details. Sources: the résumé PDF in public/
// and copy already on the site. Anything unconfirmed is marked TODO(content).

export const profile = {
  name: 'Praneth Mutyala',
  title: 'Generative AI Engineer',
  // Drawn from the résumé summary ("agentic AI solutions … RAG systems … finance and healthcare").
  positioning: 'I build production RAG and agentic AI systems for finance and healthcare.',
  // TODO(content): "5 years" comes from the résumé summary — confirm it's still the figure to show.
  summary:
    'Currently at Northern Trust, previously Humana. About 5 years taking ML and LLM systems into regulated production environments.',
  // TODO(content): 2–3 sentences in your own voice — what draws you to this work, how you like to work,
  // something outside work. Placeholder is the intro from the previous site.
  about: "I'm an AI engineer passionate about building intelligent applications that solve real-world problems.",
  // Confirmed as the public address (the résumé's pranethm65@gmail.com is not used on the site).
  email: 'saipranethm@gmail.com',
  location: 'New Jersey',
  resumeUrl: `${import.meta.env.BASE_URL}${encodeURI('Praneth Mutyala_Senior AI Engineer.pdf')}`,
}

export const socials = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/mutyala-praneth/' },
  // TODO(content): confirm. Was github.com/pranethm, but this repo and the TimeFlex_Trader repo live under praneth-mutyala.
  { id: 'github', label: 'GitHub', href: 'https://github.com/praneth-mutyala' },
  { id: 'x', label: 'X', href: 'https://x.com/pranethm' },
]

export const education = [
  { degree: 'M.S., Data Science', school: 'New Jersey Institute of Technology', location: 'Newark, NJ' },
  { degree: 'B.S., Computer Science', school: 'Vellore Institute of Technology', location: 'Amaravati, India' },
]

export const certifications = ['AWS Certified Developer – Associate', 'Microsoft Azure Fundamentals (AZ-900)']

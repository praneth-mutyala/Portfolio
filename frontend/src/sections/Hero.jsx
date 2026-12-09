import Container from '../components/Container'
import { ButtonLink, TextLink } from '../components/Links'
import { profile, socials } from '../data/profile'
import portrait from '../assets/profile.jpg'
import './Hero.css'

const github = socials.find(({ id }) => id === 'github')

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero">
      <Container className="hero__layout">
        <div className="hero__portrait reveal">
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            width="640"
            height="800"
            fetchPriority="high"
          />
        </div>

        <div className="hero__content">
          <p className="hero__eyebrow reveal">
            Sai Praneth Mutyala · AI Engineer
          </p>

          <h1
            id="hero-title"
            className="hero__title reveal"
            style={{ '--reveal-index': 1 }}
          >
            I build intelligent systems, from data and models to{' '}
            <span className="whitespace-nowrap">real-world</span> applications.
          </h1>

          <div
            className="hero__actions reveal"
            style={{ '--reveal-index': 2 }}
          >
            <ButtonLink href="#work" className="hero__button hero__button--primary">
              Explore my work
            </ButtonLink>
            <ButtonLink href={profile.resumeUrl} variant="secondary" external className="hero__button">
              Résumé
            </ButtonLink>
            <TextLink href={github.href} external className="hero__github">
              GitHub
            </TextLink>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero

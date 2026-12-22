import { quelBeauLieu as article } from '../articles/quelBeauLieu'
import { Arrow } from './Arrow'
import { Reveal } from './Reveal'
import './article.css'

export function Feature() {
  return (
    <section className="feature" id="feature">
      <div className="container">
        <Reveal className="feature__card glass">
          <div className="feature__media">
            <img src={article.hero} alt={article.heroAlt} loading="lazy" />
          </div>
          <div className="feature__body">
            <span className="eyebrow">The feature article</span>
            <h2 className="display display--lg">
              {article.title}: <em>{article.subtitle}</em>
            </h2>
            <p>
              For more than 125 years, the people behind Beaulieu Vineyard have dedicated a labor of love to the land,
              leaving their indelible mark on this world-renowned site.
            </p>
            <a href={article.path} className="btn btn--solid">
              Read the article <Arrow />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

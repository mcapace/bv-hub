import { useEffect } from 'react'
import { links } from '../content'
import { quelBeauLieu as article, QuelBeauLieuBody } from '../articles/quelBeauLieu'
import { initClickTracking, initScrollDepth } from '../lib/analytics'
import { Arrow } from './Arrow'
import { Footer } from './Footer'
import './nav.css'
import './article.css'

export function ArticlePage() {
  useEffect(() => {
    initClickTracking()
    initScrollDepth()
  }, [])

  return (
    <>
      <a href="#article" className="skip-link">
        Skip to the article
      </a>
      <header className="nav nav--scrolled article-nav">
        <div className="nav__inner glass">
          <a href="/" className="nav__brand" aria-label="Beaulieu Vineyard hub home">
            <img src="/brand/wordmark-gold.png" alt="" />
          </a>
          <div className="nav__actions">
            <a href="/" className="nav__link">
              All chapters
            </a>
            <a href={links.visit} target="_blank" rel="noreferrer" className="btn btn--solid nav__cta">
              Reserve
            </a>
          </div>
        </div>
      </header>

      <main>
        <article className="article" id="article">
          <header className="article__head container">
            <div className="article__presenter">
              <span className="eyebrow eyebrow--muted">Wine Spectator partner feature</span>
              <span className="eyebrow">Presented by Beaulieu Vineyard</span>
            </div>
            <h1 className="display display--xl">
              {article.title}: <em>{article.subtitle}</em>
            </h1>
          </header>

          <div className="container">
            <div className="img-frame article__hero">
              <img src={article.hero} alt={article.heroAlt} width={2400} height={1615} fetchPriority="high" />
            </div>
          </div>

          <div className="article__body body dropcap">
            <QuelBeauLieuBody />
          </div>

          <div className="article__ctas">
            <a href="/" className="btn btn--solid">
              Explore the full story <Arrow />
            </a>
            <a href={links.visit} target="_blank" rel="noreferrer" className="btn btn--ghost">
              Plan a visit
            </a>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}

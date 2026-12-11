import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../../components/ui/Container/Container'
import { Section } from '../../components/ui/Section/Section'
import { NotFound } from '../NotFound'
import { useSyncPageMeta } from '../../seo/useSyncPageMeta'
import {
  formatNewsDate,
  getNoticiaBySlug,
  textForLanguage,
  type NoticiaBlock,
  type NoticiaCategoryId,
} from '../../services/noticiasService'
import styles from './NoticiaDetalle.module.scss'

const CATEGORY_CLASS: Record<NoticiaCategoryId, string> = {
  institucional: styles.categoryInstitucional,
  ambiente: styles.categoryAmbiente,
  comunidad: styles.categoryComunidad,
  desarrolloMinero: styles.categoryInstitucional,
  innovacion: styles.categoryInnovacion,
  inversiones: styles.categoryInversiones,
}

function BackArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 12L6 8L10 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArticleBlocks({ blocks }: { readonly blocks: readonly NoticiaBlock[] }) {
  const { i18n } = useTranslation()

  return (
    <div className={styles.blocks}>
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          return (
            <h2 key={index} className={styles.subheading}>
              {textForLanguage(block.text, i18n.language)}
            </h2>
          )
        }

        return (
          <p key={index} className={styles.paragraph}>
            {block.parts.map((part, partIndex) => {
              if (part.type === 'text') {
                return (
                  <span key={partIndex}>{textForLanguage(part.text, i18n.language)}</span>
                )
              }

              const label = textForLanguage(part.label, i18n.language)

              if (part.external) {
                return (
                  <a
                    key={partIndex}
                    className={styles.inlineLink}
                    href={part.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                )
              }

              return (
                <Link key={partIndex} className={styles.inlineLink} to={part.href}>
                  {label}
                </Link>
              )
            })}
          </p>
        )
      })}
    </div>
  )
}

export default function NoticiaDetalle() {
  const { t, i18n } = useTranslation()
  const { slug = '' } = useParams()
  const noticia = getNoticiaBySlug(slug)
  const title = noticia ? textForLanguage(noticia.title, i18n.language) : ''
  const summary = noticia ? textForLanguage(noticia.summary, i18n.language) : ''
  const dateLabel =
    noticia?.publishedAt ? formatNewsDate(noticia.publishedAt, i18n.language) : ''

  useSyncPageMeta({
    title: noticia ? t('seo.documentTitleNewsArticle', { title }) : t('common.notFoundTitle'),
    description: noticia ? summary : t('common.notFoundBody'),
  })

  if (!noticia) {
    return <NotFound />
  }

  return (
    <article>
      <Section className={styles.hero}>
        <Container>
          <div className={styles.heroColumn}>
            <Link className={styles.backLink} to="/noticias">
              <BackArrow />
              {t('noticias.backToNews')}
            </Link>
            <p className={styles.meta}>
              <span className={`${styles.category} ${CATEGORY_CLASS[noticia.category]}`}>
                {t(`noticias.categories.${noticia.category}`)}
              </span>
              {dateLabel ? <span className={styles.date}>{dateLabel}</span> : null}
            </p>
            <h1 className={styles.title}>{title}</h1>
            {summary ? <p className={styles.summary}>{summary}</p> : null}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <img
            className={
              noticia.image.height > noticia.image.width
                ? `${styles.image} ${styles.imagePortrait}`
                : styles.image
            }
            src={noticia.image.src}
            alt={textForLanguage(noticia.image.alt, i18n.language)}
            width={noticia.image.width}
            height={noticia.image.height}
            decoding="async"
          />
          <div className={styles.body}>
            <ArticleBlocks blocks={noticia.content} />
            <hr className={styles.divider} />
            <Link className={styles.backButton} to="/noticias">
              <BackArrow />
              {t('noticias.backToList')}
            </Link>
          </div>
        </Container>
      </Section>
    </article>
  )
}

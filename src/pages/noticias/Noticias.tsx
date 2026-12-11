import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Container } from '../../components/ui/Container/Container'
import { PageHero } from '../../components/ui/PageHero/PageHero'
import { Section } from '../../components/ui/Section/Section'
import { useSyncPageMeta } from '../../seo/useSyncPageMeta'
import {
  NOTICIA_CATEGORIES,
  formatNewsDate,
  getNoticias,
  textForLanguage,
  type Noticia,
  type NoticiaCategoryId,
} from '../../services/noticiasService'
import styles from './Noticias.module.scss'

type NewsFilter = 'all' | NoticiaCategoryId

const CATEGORY_CLASS: Record<NoticiaCategoryId, string> = {
  institucional: styles.categoryInstitucional,
  ambiente: styles.categoryAmbiente,
  comunidad: styles.categoryComunidad,
  desarrolloMinero: styles.categoryInstitucional,
  innovacion: styles.categoryInnovacion,
  inversiones: styles.categoryInversiones,
}

function NewsCard({ noticia }: { readonly noticia: Noticia }) {
  const { t, i18n } = useTranslation()
  const title = textForLanguage(noticia.title, i18n.language)
  const summary = textForLanguage(noticia.summary, i18n.language)
  const dateLabel = noticia.publishedAt
    ? formatNewsDate(noticia.publishedAt, i18n.language)
    : ''

  return (
    <article className={styles.card}>
      <Link className={styles.cardLink} to={`/noticias/${noticia.slug}`}>
        <div className={styles.media}>
          <img
            className={styles.photo}
            src={noticia.image.src}
            alt={textForLanguage(noticia.image.alt, i18n.language)}
            width={1600}
            height={900}
            decoding="async"
          />
          <span className={`${styles.category} ${CATEGORY_CLASS[noticia.category]}`}>
            {t(`noticias.categories.${noticia.category}`)}
          </span>
        </div>
        <div className={styles.cardBody}>
          {dateLabel ? <p className={styles.date}>{dateLabel}</p> : null}
          <h2 className={styles.cardTitle}>{title}</h2>
          {summary ? <p className={styles.summary}>{summary}</p> : null}
          <p className={styles.more}>
            {t('noticias.readMore')}
            <span aria-hidden="true"> →</span>
          </p>
        </div>
      </Link>
    </article>
  )
}

export default function Noticias() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<NewsFilter>('all')
  const noticias = getNoticias()
  const visible =
    filter === 'all' ? noticias : noticias.filter((noticia) => noticia.category === filter)

  useSyncPageMeta({
    title: t('seo.documentTitleNews'),
    description: t('seo.metaDescriptionNews'),
  })

  return (
    <>
      <PageHero
        title={t('noticias.pageTitle')}
        description={t('noticias.pageDescription')}
        breadcrumb={{
          href: '/',
          label: t('nav.inicio'),
        }}
        eyebrow={{
          number: '5',
          label: t('nav.noticias'),
        }}
      />

      <Section>
        <Container>
          <div className={styles.filters} role="group" aria-label={t('noticias.filtersLabel')}>
            <button
              type="button"
              className={filter === 'all' ? `${styles.filter} ${styles.filterActive}` : styles.filter}
              aria-pressed={filter === 'all'}
              onClick={() => {
                setFilter('all')
              }}
            >
              {t('noticias.filterAll')}
            </button>
            {NOTICIA_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  filter === category ? `${styles.filter} ${styles.filterActive}` : styles.filter
                }
                aria-pressed={filter === category}
                onClick={() => {
                  setFilter(category)
                }}
              >
                {t(`noticias.categories.${category}`)}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className={styles.empty} role="status">
              {t('noticias.empty')}
            </p>
          ) : (
            <ul className={styles.grid}>
              {visible.map((noticia) => (
                <li key={noticia.slug}>
                  <NewsCard noticia={noticia} />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
    </>
  )
}

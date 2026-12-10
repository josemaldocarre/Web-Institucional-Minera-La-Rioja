import { useTranslation } from 'react-i18next'
import { Accordion } from '../../components/ui/Accordion/Accordion'
import { ContentSection } from '../../components/ui/ContentSection/ContentSection'
import {
  INSTITUCIONAL_AUTHORITY_VACANT,
  institucionalService,
  type AuthorityDependencia,
  type AuthorityDireccionGeneral,
  type AuthoritySuperior,
} from '../../services/institucionalService'
import styles from './Autoridades.module.scss'

const { titleKey, introKey, superiores, direccionesGenerales } =
  institucionalService.autoridades

function hasResponsible(
  value: string | null | undefined,
): value is string {
  if (value == null) {
    return false
  }

  const trimmed = value.trim()

  if (!trimmed) {
    return false
  }

  return trimmed.toUpperCase() !== INSTITUCIONAL_AUTHORITY_VACANT
}

function getVisibleDependencias(
  dependencias: readonly AuthorityDependencia[],
): AuthorityDependencia[] {
  return dependencias.filter((dependencia) => hasResponsible(dependencia.responsable))
}

function hasText(value: string | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function AuthorityCard({
  autoridad,
}: {
  readonly autoridad: AuthoritySuperior
}) {
  const { t } = useTranslation()
  const { labels } = institucionalService.autoridades
  const email = hasText(autoridad.email) ? autoridad.email : null
  const website =
    autoridad.website && hasText(autoridad.website.href) && hasText(autoridad.website.label)
      ? autoridad.website
      : null
  const address = hasText(autoridad.address) ? autoridad.address : null

  return (
    <article
      className={[
        styles.secretariaCard,
        autoridad.accent === 'orange' ? styles.secretariaCardOrange : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={`${autoridad.name}. ${t(autoridad.roleKey)}`}
    >
      <div className={styles.cardHeader}>
        {autoridad.image ? (
          <div className={styles.media}>
            <img
              className={styles.photo}
              src={autoridad.image.src}
              alt={t(autoridad.image.altKey)}
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : null}

        {autoridad.placeholder && !autoridad.image ? (
          <div className={styles.media}>
            <div
              className={styles.placeholder}
              role="img"
              aria-label={t(autoridad.placeholder.altKey)}
            >
              <span aria-hidden="true">{autoridad.placeholder.initials}</span>
            </div>
          </div>
        ) : null}

        <p className={styles.secretariaHeading}>{t(autoridad.headingKey)}</p>
      </div>

      <div className={styles.secretariaFields}>
        <div className={styles.fieldBlock}>
          <p className={styles.fieldLabel}>{t(labels.nameKey)}</p>
          <p className={styles.secretariaName}>{autoridad.name}</p>
        </div>

        <div className={styles.fieldBlock}>
          <p className={styles.fieldLabel}>{t(labels.roleKey)}</p>
          <p className={styles.secretariaRole}>{t(autoridad.roleKey)}</p>
        </div>

        {email ? (
          <div className={styles.fieldBlock}>
            <p className={styles.fieldLabel}>{t(labels.emailKey)}</p>
            <a className={styles.contactLink} href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        ) : null}

        {website ? (
          <div className={styles.fieldBlock}>
            <p className={styles.fieldLabel}>{t(labels.websiteKey)}</p>
            <a
              className={styles.contactLink}
              href={website.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {website.label}
            </a>
          </div>
        ) : null}

        {address ? (
          <div className={styles.fieldBlock}>
            <p className={styles.fieldLabel}>{t(labels.addressKey)}</p>
            <p className={styles.contactValue}>{address}</p>
          </div>
        ) : null}
      </div>
    </article>
  )
}

function DireccionGeneralPanel({
  direccion,
}: {
  readonly direccion: AuthorityDireccionGeneral
}) {
  const { t } = useTranslation()
  const directorName = hasResponsible(direccion.director)
    ? direccion.director
    : null
  const dependencias = getVisibleDependencias(direccion.dependencias)

  if (!directorName && dependencias.length === 0) {
    return null
  }

  return (
    <div className={styles.panel}>
      {directorName ? (
        <p className={styles.directorName}>
          {directorName}
        </p>
      ) : null}

      {dependencias.length > 0 ? (
        <ul className={styles.dependentList}>
          {dependencias.map((dependencia) => (
            <li key={dependencia.id} className={styles.dependentItem}>
              <span className={styles.dependentTitle}>{t(dependencia.cargoKey)}</span>
              <span className={styles.responsibleName}>{dependencia.responsable}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export default function Autoridades() {
  const { t } = useTranslation()

  return (
    <ContentSection
      id="autoridades"
      title={t(titleKey)}
      description={introKey ? t(introKey) : undefined}
    >
      <div className={styles.layout}>
        <div className={styles.superiores}>
          {superiores.map((autoridad) => (
            <AuthorityCard key={autoridad.id} autoridad={autoridad} />
          ))}
        </div>

        <Accordion
          items={direccionesGenerales.map((direccion) => ({
            id: direccion.id,
            title: t(direccion.nombreKey),
            content: <DireccionGeneralPanel direccion={direccion} />,
          }))}
        />
      </div>
    </ContentSection>
  )
}

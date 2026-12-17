import { useTranslation } from 'react-i18next'
import { CatastroViewer } from '../../features/catastro/CatastroViewer'
import { ContentSection } from '../../components/ui/ContentSection/ContentSection'
import { FeatureDocumentCards } from '../../features/home/components/FeatureDocumentsSection/FeatureDocumentsSection'
import { gestionMineraService } from '../../services/gestionMineraService'
import styles from './Tramites.module.scss'

const { titleKey, introKey, portalMinero, services } = gestionMineraService.tramites

function IconDownload() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"
      />
    </svg>
  )
}

function IconExternalLink() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"
      />
    </svg>
  )
}


export default function Tramites() {
  const { t } = useTranslation()
  const catastroSvc = services.find((s) => s.id === 'catastro-minero')
  const catastroData = catastroSvc?.catastroData
  const filteredServices = services.filter((s) => s.id !== 'catastro-minero')

  const hasDwg = Boolean(catastroData?.dwg?.trim())
  const hasPdf = Boolean(catastroData?.pdf?.trim())
  const catastroTitle = catastroSvc ? t(catastroSvc.titleKey) : ''

  return (
    <ContentSection
      id="tramites"
      title={t(titleKey)}
      description={introKey ? t(introKey) : undefined}
    >
      <div className={styles.portalMineroContainer}>
        <a href={portalMinero?.href} className={styles.btn} target="_blank" rel="noopener noreferrer">
          <span style={{ marginRight: '8px' }}>
            {portalMinero ? t(portalMinero.ctaKey) : undefined} 
            </span>
          <IconExternalLink />
          </a>
      </div>

      <FeatureDocumentCards
        items={filteredServices.map(
          ({ titleKey: serviceTitleKey, descriptionKey, ctaKey, href, icon, accent, badgeKey }) => ({
            title: t(serviceTitleKey),
            description: t(descriptionKey),
            cta: t(ctaKey),
            href,
            icon,
            accent,
            badge: badgeKey ? t(badgeKey) : undefined,
          }),
        )}
      />

      {catastroSvc && catastroData ? (
        <section id="catastro-detalle" className={styles.catastroSection}>
          <header className={styles.catastroHeader}>
            <h3 className={styles.catastroTitle}>{catastroTitle}</h3>
            <p className={styles.catastroIntro}>{t(catastroSvc.descriptionKey)}</p>
          </header>

          <div className={styles.viewerContainer}>
            <CatastroViewer
              geojsonUrls={catastroData.geojsonUrls}
              title={t('gestionMinera.tramites.catastro.viewerTitle', {
                title: catastroTitle,
              })}
            />

            <div className={styles.downloadActions}>
              {hasDwg && (
                <a href={catastroData.dwg} className={styles.btn} target="_blank" rel="noopener noreferrer">
                  <IconDownload />
                  <span style={{ marginLeft: '8px' }}>
                    {t('gestionMinera.tramites.catastro.downloadDwg')}
                  </span>
                </a>
              )}
              {hasPdf && (
                <a href={catastroData.pdf} className={`${styles.btn} ${styles.btnGreen}`} target="_blank" rel="noopener noreferrer">
                  <IconDownload />
                  <span style={{ marginLeft: '8px' }}>
                    {t('gestionMinera.tramites.catastro.downloadPdf')}
                  </span>
                </a>
              )}
            </div>
          </div>
        </section>
      ) : null}
    </ContentSection>
  )
}

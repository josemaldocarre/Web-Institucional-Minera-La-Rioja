import { useId, useLayoutEffect, useRef, useState } from 'react'
import type { FocusEvent, KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Container } from '../../../../components/ui/Container/Container'
import { MotionReveal } from '../../../../components/ui/MotionReveal/MotionReveal'
import { Section } from '../../../../components/ui/Section/Section'
import { SectionHeader } from '../../../../components/ui/SectionHeader/SectionHeader'
import type { HomeExternalPortalsBlock } from '../../../../services/homeService'
import documentStyles from '../FeatureDocumentsSection/FeatureDocumentsSection.module.scss'
import styles from './ExternalPortalsSection.module.scss'

const SCROLL_END_EPSILON = 2

export interface ExternalPortalsSectionProps {
  readonly portals: HomeExternalPortalsBlock
}

interface CarouselScrollState {
  readonly canPrev: boolean
  readonly canNext: boolean
}

function carouselRoleDescription(language: string): string {
  const base = language.split('-')[0]
  if (base === 'en') return 'carousel'
  if (base === 'zh') return '轮播'
  return 'carrusel'
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function cardStep(track: HTMLDivElement): number {
  const card = track.querySelector<HTMLElement>('[data-portal-card]')
  if (!card) return track.clientWidth
  const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
  return card.getBoundingClientRect().width + gap
}

function readScrollState(track: HTMLDivElement): CarouselScrollState {
  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)

  return {
    canPrev: track.scrollLeft > SCROLL_END_EPSILON,
    canNext: maxScroll - track.scrollLeft > SCROLL_END_EPSILON,
  }
}

function IconChevron({ direction }: { readonly direction: 'left' | 'right' }) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d={
          direction === 'left'
            ? 'M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z'
            : 'M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z'
        }
      />
    </svg>
  )
}

export function ExternalPortalsSection({ portals }: ExternalPortalsSectionProps) {
  const { t, i18n } = useTranslation()
  const headingId = useId()
  const trackId = useId()
  const trackRef = useRef<HTMLDivElement>(null)
  const [scrollState, setScrollState] = useState<CarouselScrollState>({
    canPrev: false,
    canNext: false,
  })

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return

    const sync = () => {
      const next = readScrollState(track)
      setScrollState((current) =>
        current.canPrev === next.canPrev && current.canNext === next.canNext
          ? current
          : next,
      )
    }

    sync()
    track.addEventListener('scroll', sync, { passive: true })
    const observer = new ResizeObserver(sync)
    observer.observe(track)

    return () => {
      track.removeEventListener('scroll', sync)
      observer.disconnect()
    }
  }, [portals.items.length])

  function scrollByCard(direction: -1 | 1) {
    const track = trackRef.current
    if (!track) return

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    const nextLeft = Math.min(
      maxScroll,
      Math.max(0, track.scrollLeft + direction * cardStep(track)),
    )

    track.scrollTo({
      left: nextLeft,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  function handleControlKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollByCard(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollByCard(-1)
    }
  }

  function handleCardFocus(event: FocusEvent<HTMLElement>) {
    const track = trackRef.current
    if (!track) return

    const trackRect = track.getBoundingClientRect()
    const cardRect = event.currentTarget.getBoundingClientRect()
    const fullyVisible =
      cardRect.left >= trackRect.left - 1 && cardRect.right <= trackRect.right + 1

    if (fullyVisible) return

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    const nextLeft = Math.min(
      maxScroll,
      Math.max(0, track.scrollLeft + (cardRect.left - trackRect.left)),
    )

    track.scrollTo({
      left: nextLeft,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  return (
    <Section aria-labelledby={headingId}>
      <Container>
        <MotionReveal>
          <div
            className={styles.carousel}
            role="region"
            aria-roledescription={carouselRoleDescription(i18n.language)}
            aria-labelledby={headingId}
          >
            <div className={styles.toolbar}>
              <header className={documentStyles.header}>
                <SectionHeader
                  headingId={headingId}
                  eyebrow={t(portals.eyebrowKey)}
                  title={t(portals.titleKey)}
                  variant="orange"
                />
                <p className={documentStyles.subtitle}>{t(portals.subtitleKey)}</p>
              </header>

              <div className={styles.controls}>
                <button
                  type="button"
                  className={styles.control}
                  aria-label={t('home.externalPortals.controls.previous')}
                  aria-controls={trackId}
                  disabled={!scrollState.canPrev}
                  onClick={() => scrollByCard(-1)}
                  onKeyDown={handleControlKeyDown}
                >
                  <IconChevron direction="left" />
                </button>

                <button
                  type="button"
                  className={styles.control}
                  aria-label={t('home.externalPortals.controls.next')}
                  aria-controls={trackId}
                  disabled={!scrollState.canNext}
                  onClick={() => scrollByCard(1)}
                  onKeyDown={handleControlKeyDown}
                >
                  <IconChevron direction="right" />
                </button>
              </div>
            </div>

            <div id={trackId} ref={trackRef} className={styles.track}>
              {portals.items.map(
                ({ href, image, titleKey, descriptionKey, ctaKey }) => (
                  <article
                    key={href}
                    className={styles.card}
                    data-portal-card
                    onFocus={handleCardFocus}
                  >
                    <figure className={styles.media}>
                      <img
                        className={styles.image}
                        src={image}
                        alt={t(titleKey)}
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>

                    <div className={styles.content}>
                      <h3 className={styles.title}>{t(titleKey)}</h3>
                      <p className={styles.description}>{t(descriptionKey)}</p>
                      <a
                        className={styles.cta}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t(ctaKey)}
                      </a>
                    </div>
                  </article>
                ),
              )}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  )
}

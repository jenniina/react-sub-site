import '../../css/blob.css'
import { useLanguageContext } from '../../contexts/LanguageContext'
import SEO from '../../components/SEO/SEO'

import blobBirb from '../../assets/blob-birb.png'
import blobDog from '../../assets/blob-dog.png'
import blobFish from '../../assets/blob-fish.png'
import bubblyFish from '../../assets/bubbly-fish.png'
import face from '../../assets/face.png'
import { useModal } from '../../hooks/useModal'

const sampleArtwork = [
  { src: bubblyFish, caption: 'BubblesAndFish' },
  { src: face, caption: 'Face' },
  { src: blobDog, caption: 'Dog' },
  { src: blobFish, caption: 'SwimmingFish' },
  { src: blobBirb, caption: 'FlyingBird' },
] as const

const BLOB_MIGRATION_PREFIX = '__blob_art_migration__:'
const BLOB_STORAGE_KEY_PATTERN =
  /^(BlobCanvasSize|BlobCanvasOffset|BlobLayerAmount|BackgroundColor|Draggables)\d+$/

const buildBlobMigrationWindowName = () => {
  if (typeof window === 'undefined') return ''

  const storage: Record<string, string> = {}

  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index)
    if (!key || !BLOB_STORAGE_KEY_PATTERN.test(key)) continue

    const value = window.localStorage.getItem(key)
    if (value != null) {
      storage[key] = value
    }
  }

  return `${BLOB_MIGRATION_PREFIX}${JSON.stringify({
    source: window.location.origin,
    timestamp: Date.now(),
    storage,
  })}`
}

export default function BlobPage({ type }: { type: string }) {
  const { t } = useLanguageContext()
  const { show } = useModal()

  const handleStandaloneLinkClick = () => {
    if (typeof window === 'undefined') return

    window.name = buildBlobMigrationWindowName()
  }

  return (
    <>
      <SEO
        title={`${t('Blobs')} | ${t('BlobAppSlogan')}`}
        description={t('BlobAppIntro')}
        canonicalUrl="https://react.jenniina.fi/portfolio/blob"
      />
      <div className={`blob ${type}`}>
        <div className="inner-wrap">
          <section>
            <div className="card">
              <div>
                <div
                  className="flex column gap2"
                  style={{
                    marginTop: '2rem',
                    textAlign: 'center',
                  }}
                >
                  <p className="medium">
                    {t('OrganicArtworkTool')}.{' '}
                    {t('BlobArtStudioDescription')}{' '}
                  </p>
                  <p>{t('BlobAppIntro')}</p>
                  <p className="flex column gap">
                    {t('BlobArtStudio')}:
                    <big>
                      <a
                        href="https://blobs.jenniina.fi"
                        onClick={handleStandaloneLinkClick}
                      >
                        blobs.jenniina.fi &raquo;
                      </a>
                    </big>
                  </p>
                  <ul
                    className="blob-artwork-gallery"
                    aria-label={t('SeeSampleArtworkCreatedWithTheApp')}
                  >
                    {sampleArtwork.map(({ src, caption }) => (
                      <li key={caption}>
                        <figure>
                          <button
                            type="button"
                            className="blob-artwork-button"
                            aria-label={`${t('ClickToOpenLargeImage')}: ${t(caption)}`}
                            onClick={() =>
                              show({
                                title: t(caption),
                                className: 'blob-artwork-modal',
                                children: (
                                  <img
                                    src={src}
                                    alt={t(caption)}
                                    loading="lazy"
                                  />
                                ),
                              })
                            }
                          >
                            <img src={src} alt={t(caption)} loading="lazy" />
                            <figcaption>{t(caption)}</figcaption>{' '}
                          </button>
                        </figure>
                      </li>
                    ))}
                  </ul>
                  <p>
                    <a href="https://github.com/jenniina/blob-art">
                      GitHub &raquo;
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

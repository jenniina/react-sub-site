import styles from '../../pages/css/portfolio.module.css'
import { Link } from 'react-router-dom'
import { useLanguageContext } from '../../contexts/LanguageContext'
import {
  getPortfolioPreviewUrl,
  getPortfolioTitle,
  portfolioItems,
  renderPortfolioIcon,
} from '../../data/portfolioItems'
import { useModal } from '../../hooks/useModal'

export default function Portfolio() {
  const { t } = useLanguageContext()
  const { show } = useModal()

  return (
    <section className={`card ${styles.card}`}>
      <div>
        <div className={styles.notes}>
          <p className={styles.introparagraph}>
            {t('ThisSiteFocusesOnReactApplications')} <br /> <br />
            <a href="https://jenniina.fi/#portfolio">{t('MainSite')}</a>
            <br />
            <br />
            {t('PleaseReportAnyIssuesWithTheSiteToJenniina')}:{' '}
            <Link to="/portfolio/select?survey=true">
              {t('Survey').toLowerCase()}
            </Link>{' '}
          </p>
          <h2>{t('ReactApps')}</h2>

          <p>{t('ReactSpecificAppsMadeWithViteAndTypescript')}</p>
        </div>
        <ul className={`${styles.list} ${styles.showcase}`}>
          {portfolioItems.map((item) => {
            const previewUrl = getPortfolioPreviewUrl(item.preview)
            const previewAlt = String(
              item.alt?.(t) ?? getPortfolioTitle(item, t)
            )

            return (
              <li
                key={item.id}
                className={
                  item.listClassName === 'multistep'
                    ? styles.multistep
                    : undefined
                }
              >
                <span>
                  <Link to={item.url}>
                    {renderPortfolioIcon(item.icon)}
                    <span>
                      {item.id === 'composer'
                        ? `${getPortfolioTitle(item, t)} (${t('Website')})`
                        : getPortfolioTitle(item, t)}
                    </span>
                  </Link>
                  <p>{item.description(t)}</p>
                </span>
                {previewUrl && (
                  <figure>
                    <button
                      type="button"
                      className={styles.previewButton}
                      aria-label={`${t('ClickToOpenLargeImage')}: ${previewAlt}`}
                      onClick={() =>
                        show({
                          title: previewAlt,
                          className: styles.previewModal,
                          children: <img src={previewUrl} alt={previewAlt} />,
                        })
                      }
                    >
                      <img src={previewUrl} alt={previewAlt} loading="lazy" />
                    </button>
                    <figcaption>{previewAlt}</figcaption>
                  </figure>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

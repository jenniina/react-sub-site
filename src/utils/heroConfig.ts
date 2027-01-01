import { ELanguages } from '../types'
import { translations as t } from '../i18n/translations'

export interface HeroProps {
  heading: string
  text: string
  description: string
  address: string
  reset?: string
  instructions?: string
  language: ELanguages
}

const heroConfig: Record<string, (language: ELanguages) => HeroProps> = {
  '/': (language) => ({
    heading: t.Welcome[language],
    text: t.ExploreACollectionOfToolsGamesWebsitesAndCreativeExperiments[
      language
    ],
    description: '',
    address: '',
    language,
  }),
  '/portfolio': (language) => ({
    heading: t.Portfolio[language],
    text: t.WelcomeToACollectionOfWebApps[language],
    description: 'React, Node.js, Express, MongoDB, MySQL, Sequelize',
    address: 'portfolio',
    language,
    instructions: t.TryDraggingTheBlobs[language],
  }),
  /* Temporarily disable the hair salon Hero config.
  '/portfolio/salon': (language) => ({
    heading: t.HairSalonWebsite[language],
    text: 'React, Node.js, Express, MySQL, Sequelize',
    description: '',
    address: 'salon',
    language,
  }),
  */
  '/portfolio/composer': (language) => ({
    heading: t.ComposerOlliSanta[language],
    text: t.ConductorDescription[language],
    description: 'React, Node.js, Express, MongoDB',
    address: 'composer',
    language,
  }),
  '/portfolio/blob': (language) => ({
    heading: t.BlobArtStudio[language],
    text: `${t.BlobAppSlogan[language]}.`,
    description: `${t.AWebAppForCreatingAbstractBlobBasedArtwork[language]} ${t.TryDraggingTheBlobs[language]}.`,
    address: 'blob',
    language,
    instructions: t.TryDraggingTheBlobs[language],
  }),
  '/portfolio/draganddrop': (language) => ({
    heading: t.InteractiveSortingBoard[language],
    text: t.InteractiveSortingBoardDescription[language],
    description: t.SortTheColorsToADifferentContainerOr[language],
    address: 'draganddrop',
    language,
    instructions: t.TryDraggingThePagesOverAnother[language],
  }),
  '/portfolio/todo': (language) => ({
    heading: t.TaskPlanner[language],
    text: t.GetOrganizedOneTaskAtATime[language],
    description: t.TodoDescription[language],
    address: 'todo',
    language,
  }),
  '/portfolio/select': (language) => ({
    heading: t.AccessibleSelectionMenus[language],
    text: t.AccessibleSelectionMenusDescription[language],
    description: t.SingleSelectOrMultipleSelect[language],
    address: 'select',
    language,
  }),
  '/portfolio/form': (language) => ({
    heading: t.StepByStepContactForm[language],
    text: t.MultiStep[language],
    description: t.MultiStepContactFormDescription[language],
    address: 'form',
    language,
  }),
  '/portfolio/jokes': (language) => ({
    heading: t.TheComediansCompanion[language],
    text: t.AJokeGeneratorForTheComicallyInclined[language],
    description: t.JokesDescription[language],
    address: 'jokes',
    language,
    reset: t.Reset[language],
    instructions: t.TryTappingTheShapes[language],
  }),
  '/portfolio/quiz': (language) => ({
    heading: t.QuizApp[language],
    text: t.TestYourKnowledge[language],
    description: t.ChallengeYourself[language],
    address: 'quiz',
    language,
    instructions: t.TryTappingTheShapes[language],
  }),
  '/portfolio/colors': (language) => ({
    heading: 'Contrast at a Glance',
    text: t.TestColorCombinations[language],
    description: t.ColorPaletteToolDescription[language],
    address: 'colors',
    language,
    instructions: t.TryDraggingTheOrbs[language],
  }),
  '/portfolio/memory': (language) => ({
    heading: t.MemoryGame[language],
    text: t.MemoryGameIntro[language],
    description: t.MemoryGameDescription[language],
    address: 'memory',
    language,
  }),
  '/portfolio/media': (language) => ({
    heading: t.ImagesQuotesAndPoetry[language],
    text: t.MediaDescription[language],
    description:
      t.TheWordCloudIsFormedFromTheDifferentCategoriesAvailableInTheQuotesAPI[
        language
      ],
    address: 'media',
    language,
  }),
  '/contact': (language) => ({
    heading: t.Contact[language],
    text: t.LetsCollaborate[language],
    description: '',
    address: 'contact',
    language,
  }),
  '/cart': (language) => ({
    heading: t.ShoppingCart[language],
    text: '',
    description: '',
    address: 'cart',
    language,
  }),
  '/store': (language) => ({
    heading: t.Store[language],
    text: t.WebpagesAndGraphicDesign[language],
    description: '',
    address: 'store',
    language,
  }),
  '/disclaimer': (language) => ({
    heading: t.PrivacyAndSecurityDisclaimer[language],
    text: `${t.LastUpdated[language]}: 2024/10/20`,
    description: '',
    address: 'disclaimer',
    language,
  }),
  '/terms': (language) => ({
    heading: t.TermsOfService[language],
    text: `${t.LastUpdated[language]}: 2024/10/20`,
    description: '',
    address: 'terms',
    language,
  }),
  '/orders': (language) => ({
    heading: t.Orders[language],
    text: '',
    description: '',
    address: 'orders',
    language,
  }),
  '/edit': (language) => ({
    heading: t.UserEdit[language],
    text: t.EditUserSettings[language],
    description: '',
    address: 'edit',
    language,
  }),
  '/test': (language) => ({
    heading: 'Test Page',
    text: '',
    description: '',
    address: 'test',
    language,
  }),
}

export function getHeroProps(
  pathname: string,
  displayPath: string,
  language: ELanguages
): HeroProps {
  const normalize = (p: string) => {
    if (!p) return '/'
    if (p === '/') return '/'
    return p.replace(/\/+$/g, '').replace(/\/$/, '') || '/'
  }

  const normPath = normalize(pathname)
  const normDisplay = normalize(displayPath)

  const tryExact = (p: string) => heroConfig[p]

  let configFn = tryExact(normDisplay) ?? tryExact(normPath)

  if (!configFn) {
    const keys = Object.keys(heroConfig).sort((a, b) => b.length - a.length)
    const match = keys.find((k) => {
      if (k === '/') return false
      return (
        normPath === k ||
        normPath.startsWith(k + '/') ||
        normDisplay === k ||
        normDisplay.startsWith(k + '/')
      )
    })
    configFn = match ? heroConfig[match] : heroConfig['/']
  }

  return configFn(language)
}

export default heroConfig

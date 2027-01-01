import React, { ComponentProps } from 'react'
import Icon from '../components/Icon/Icon'
import MemorySVG from '../components/Memory/components/MemorySVG'
import { firstToUpperCase } from '../utils'
import { TranslationKey } from '../i18n/translations'
import BlobSVG from '../components/Icon/BlobSVG'

type ConcreteIconProps = Exclude<
  ComponentProps<typeof Icon>,
  { lib?: undefined; name?: undefined }
>
type PortfolioNamedIcon = { kind: 'icon' } & ConcreteIconProps

export type PortfolioIconSpec =
  | PortfolioNamedIcon
  | { kind: 'memory'; size: number }
  | { kind: 'blob'; size: string | number }

export interface PortfolioItemDef {
  id: string
  url: string
  title: { kind: 't'; key: TranslationKey } | { kind: 'text'; text: string }
  navLabel?: { kind: 't'; key: TranslationKey } | { kind: 'text'; text: string }
  icon: PortfolioIconSpec
  description: (t: (key: TranslationKey) => string) => React.ReactNode
  listClassName?: string
  preview: string
  alt: (t: (key: TranslationKey) => string) => React.ReactNode
}

const portfolioPreviewAssets = import.meta.glob<string>(
  '../assets/**/*.{avif,gif,jpeg,jpg,png,svg,webp}',
  { eager: true, import: 'default', query: '?url' }
)

export function getPortfolioPreviewUrl(preview?: string) {
  if (!preview) return undefined
  if (preview.startsWith('/') || /^https?:\/\//i.test(preview)) return preview
  return portfolioPreviewAssets[preview]
}

function renderNamedIcon(iconProps: ConcreteIconProps) {
  return <Icon {...iconProps} />
}

export function renderPortfolioIcon(icon: PortfolioIconSpec) {
  if (icon.kind === 'memory') return <MemorySVG size={icon.size} />
  if (icon.kind === 'blob') return <BlobSVG size={String(icon.size)} />
  const { kind, ...iconProps } = icon
  void kind
  return renderNamedIcon(iconProps)
}

export function getPortfolioTitle(
  item: PortfolioItemDef,
  t: (key: TranslationKey) => string
) {
  if (item.title.kind === 'text') return item.title.text
  return t(item.title.key)
}

export function getPortfolioNavLabel(
  item: PortfolioItemDef,
  t: (key: TranslationKey) => string
) {
  const label = item.navLabel ?? item.title
  if (label.kind === 'text') return label.text
  return t(label.key)
}

// IMPORTANT: order follows the current Featured carousel order.
export const portfolioItems: PortfolioItemDef[] = [
  {
    id: 'colors',
    url: '/portfolio/colors',
    icon: { kind: 'icon', lib: 'bi', name: 'BiSolidColorFill' },
    title: { kind: 't', key: 'ColorAccessibility' },
    navLabel: { kind: 't', key: 'ColorAccessibility' },
    description: (t) =>
      `${t('TestColorCombinations')}. ${t('ColorPaletteToolDescription')}. ${t('TestColorCombinations')} - ${t('AtAGlance')}.`,
    preview: '../assets/Preview_colors1.png',
    alt: (t) =>
      `${t('Preview')}: ${t('WCAGTool')} (${t('ColorAccessibility')})`,
  },
  {
    id: 'jokes',
    url: '/portfolio/jokes',
    icon: { kind: 'icon', lib: 'gi', name: 'GiAbstract019' },
    title: { kind: 't', key: 'TheComediansCompanion' },
    navLabel: { kind: 't', key: 'Jokes' },
    description: (t) =>
      `${t('AJokeGeneratorForTheComicallyInclined')}. ${t('JokeAppWithCustomizableOptions')}. ${firstToUpperCase(
        t('SubmitAJoke').toLowerCase()
      )}. ${t('SeeLocalJokes')}. ${t('SaveJokes')}. ${t('JokesDescription')}`,
    preview: '../assets/Preview_jokes1.png',
    alt: (t) => `${t('Preview')}: ${t('TheComediansCompanion')}`,
  },
  {
    id: 'blob',
    url: '/portfolio/blob',
    icon: { kind: 'blob', size: 60 },
    title: { kind: 't', key: 'BlobArtStudio' },
    navLabel: { kind: 't', key: 'Blob' },
    description: (t) =>
      `${t('BlobAppSlogan')}. ${t('BlobAppIntro')} ${t('AWebAppForCreatingAbstractBlobBasedArtwork')} ${t('SaveOrDownloadArt')}.`,
    preview: '../assets/bubbly-fish.png',
    alt: (t) => `${t('Preview')}: ${t('BlobArtStudio')}`,
  },
  {
    id: 'composer',
    url: '/portfolio/composer',
    icon: { kind: 'icon', lib: 'bs', name: 'BsMusicNoteBeamed' },
    title: { kind: 't', key: 'ComposerOlliSanta' },
    navLabel: { kind: 't', key: 'ComposerOlliSanta' },
    description: (t) => `${t('ConductorDescription')} ${t('ComposerIntro1')}`,
    preview: '../assets/Preview_composer1.png',
    alt: (t) => `${t('Preview')}: ${t('ComposerOlliSanta')}`,
  },
  /* Temporarily hide the hair salon project from the portfolio.
  {
    id: 'salon',
    url: '/portfolio/salon',
    icon: { kind: 'icon', lib: 'gi', name: 'GiComb' },
    title: { kind: 't', key: 'HairSalonWebsite' },
    navLabel: { kind: 't', key: 'HairSalon' },
    description: (t) => `${t('Website')}: Parturi Kampaamo Hannastiina`,
  },
  */
  {
    id: 'media',
    url: '/portfolio/media',
    icon: { kind: 'icon', lib: 'io', name: 'IoMdImages' },
    title: { kind: 't', key: 'ImagesQuotesAndPoetry' },
    navLabel: { kind: 't', key: 'Media' },
    description: (t) =>
      `${t('MediaDescription')} ${t('MediaWithQuotesOrPoems')}. ${t('TheWordCloudIsFormedFromTheDifferentCategoriesAvailableInTheQuotesAPI')}`,
    preview: '../assets/Preview_media1.png',
    alt: (t) => `${t('Preview')}: ${t('Media')}`,
  },
  {
    id: 'draganddrop',
    url: '/portfolio/draganddrop',
    icon: { kind: 'icon', lib: 'ri', name: 'RiDragDropLine' },
    title: { kind: 't', key: 'InteractiveSortingBoard' },
    navLabel: { kind: 't', key: 'DragAndDrop' },
    description: (t) =>
      `${t('InteractiveSortingBoardDescription')} ${t('DragAndDropAppIntro')} ${t(
        'ColorTheDraggableCardsAndContainersAndSortThem'
      )}`,
    preview: '../assets/Preview_dnd1.png',
    alt: (t) => `${t('Preview')}: ${t('DragAndDrop')}`,
  },
  {
    id: 'memory',
    url: '/portfolio/memory',
    icon: { kind: 'memory', size: 70 },
    title: { kind: 't', key: 'MemoryGame' },
    navLabel: { kind: 't', key: 'MemoryGame' },
    description: (t) => `${t('MemoryGameIntro')} ${t('MemoryGameDescription')}`,
    preview: '../assets/Preview_memory1.png',
    alt: (t) => `${t('Preview')}: ${t('MemoryGame')}`,
  },
  {
    id: 'quiz',
    url: '/portfolio/quiz',
    icon: { kind: 'icon', lib: 'md', name: 'MdOutlineQuiz' },
    title: { kind: 't', key: 'QuizApp' },
    navLabel: { kind: 't', key: 'Quiz' },
    description: (t) => `${t('TestYourKnowledge')}. ${t('ChallengeYourself')}`,
    preview: '../assets/Preview_quiz1.png',
    alt: (t) => `${t('Preview')}: ${t('QuizApp')}`,
  },
  {
    id: 'select',
    url: '/portfolio/select',
    icon: { kind: 'icon', lib: 'bi', name: 'BiSelectMultiple' },
    title: { kind: 't', key: 'AccessibleSelectionMenus' },
    navLabel: { kind: 't', key: 'CustomSelect' },
    description: (t) =>
      `${t('AccessibleSelectionMenusDescription')} ${t('CustomSelectIntro')} ${t('PleaseFillInTheSurvey')}`,
    preview: '../assets/Preview_select1.png',
    alt: (t) => `${t('Preview')}: ${t('CustomSelect')}`,
  },
  {
    id: 'form',
    url: '/portfolio/form',
    icon: { kind: 'icon', lib: 'ai', name: 'AiOutlineForm' },
    title: { kind: 't', key: 'StepByStepContactForm' },
    navLabel: { kind: 't', key: 'MultistepForm' },
    description: (t) =>
      `${t('MultistepFormIntro')} ${t('MultiStepContactFormDescription')}`,
    listClassName: 'multistep',
    preview: '../assets/Preview_form1.png',
    alt: (t) => `${t('Preview')}: ${t('MultistepForm')}`,
  },
  {
    id: 'todo',
    url: '/portfolio/todo',
    icon: { kind: 'icon', lib: 'ri', name: 'RiTodoLine' },
    title: { kind: 't', key: 'TaskPlanner' },
    navLabel: { kind: 't', key: 'ToDo' },
    description: (t) =>
      `${t('GetOrganizedOneTaskAtATime')} ${t('TodoDescription')}`,
    preview: '../assets/Preview_todo1.png',
    alt: (t) => `${t('Preview')}: ${t('TaskPlanner')}`,
  },
]

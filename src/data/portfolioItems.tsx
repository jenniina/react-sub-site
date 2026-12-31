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
  preview?: string
  alt?: (t: (key: TranslationKey) => string) => React.ReactNode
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
      `${t('WCAGTool')}. ${t('TestColorCombinations')} - ${t('AtAGlance')}.`,
    preview: '../assets/Preview_colors1.png',
    alt: (t) => `${t('Preview')}: ${t('ColorAccessibility')}`,
  },
  {
    id: 'jokes',
    url: '/portfolio/jokes',
    icon: { kind: 'icon', lib: 'gi', name: 'GiAbstract019' },
    title: { kind: 't', key: 'TheComediansCompanion' },
    navLabel: { kind: 't', key: 'Jokes' },
    description: (t) =>
      `${t('JokeAppWithCustomizableOptions')}. ${t('UsesSeveralAPIs')}. ${firstToUpperCase(
        t('SubmitAJoke').toLowerCase()
      )}. ${t('SeeLocalJokes')}. ${t('SaveJokes')}.`,
    preview: '../assets/Preview_jokes1.png',
    alt: (t) => `${t('Preview')}: ${t('TheComediansCompanion')}`,
  },
  {
    id: 'blob',
    url: '/portfolio/blob',
    icon: { kind: 'blob', size: 60 },
    title: { kind: 't', key: 'BlobArtApp' },
    navLabel: { kind: 't', key: 'Blob' },
    description: (t) =>
      `${t('BlobAppSlogan')}. ${t('BlobAppIntro')} ${t('SupportsLayers')}. ${t('SaveOrDownloadArt')}.`,
    preview: '../assets/bubbly-fish.png',
    alt: (t) => `${t('Preview')}: ${t('BlobArtApp')}`,
  },
  {
    id: 'composer',
    url: '/portfolio/composer',
    icon: { kind: 'icon', lib: 'bs', name: 'BsMusicNoteBeamed' },
    title: { kind: 't', key: 'ComposerOlliSanta' },
    navLabel: { kind: 't', key: 'ComposerOlliSanta' },
    description: (t) => `${t('ComposerIntro1')}`,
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
    title: { kind: 't', key: 'Media' },
    navLabel: { kind: 't', key: 'Media' },
    description: (t) =>
      `${t('MediaWithQuotesOrPoems')}. ${t('UsesThreeDifferentAPI')} (${t('AndMyOwn')}).`,
  },
  {
    id: 'draganddrop',
    url: '/portfolio/draganddrop',
    icon: { kind: 'icon', lib: 'ri', name: 'RiDragDropLine' },
    title: { kind: 't', key: 'DragAndDrop' },
    navLabel: { kind: 't', key: 'DragAndDrop' },
    description: (t) =>
      `${t('DragAndDropAppIntro')} ${t(
        'ColorTheDraggableCardsAndContainersAndSortThem'
      )}`,
  },
  {
    id: 'memory',
    url: '/portfolio/memory',
    icon: { kind: 'memory', size: 70 },
    title: { kind: 't', key: 'MemoryGame' },
    navLabel: { kind: 't', key: 'MemoryGame' },
    description: (t) => t('MemoryGameIntro'),
  },
  {
    id: 'quiz',
    url: '/portfolio/quiz',
    icon: { kind: 'icon', lib: 'md', name: 'MdOutlineQuiz' },
    title: { kind: 't', key: 'QuizApp' },
    navLabel: { kind: 't', key: 'Quiz' },
    description: (t) => t('QuizAppIntro'),
  },
  {
    id: 'select',
    url: '/portfolio/select',
    icon: { kind: 'icon', lib: 'bi', name: 'BiSelectMultiple' },
    title: { kind: 't', key: 'CustomSelect' },
    navLabel: { kind: 't', key: 'CustomSelect' },
    description: (t) =>
      `${t('CustomSelectIntro')} ${t('PleaseFillInTheSurvey')}`,
  },
  {
    id: 'form',
    url: '/portfolio/form',
    icon: { kind: 'icon', lib: 'ai', name: 'AiOutlineForm' },
    title: { kind: 't', key: 'MultistepForm' },
    navLabel: { kind: 't', key: 'MultistepForm' },
    description: (t) => t('MultistepFormIntro'),
    listClassName: 'multistep',
  },
  {
    id: 'todo',
    url: '/portfolio/todo',
    icon: { kind: 'icon', lib: 'ri', name: 'RiTodoLine' },
    title: { kind: 't', key: 'TodoApp' },
    navLabel: { kind: 't', key: 'ToDo' },
    description: (t) => t('TodoAppIntro'),
  },
  // {
  //   id: 'graphql',
  //   url: '/portfolio/graphql',
  //   icon: { kind: 'icon', lib: 'gr', name: 'GrGraphQl' },
  //   title: { kind: 'text', text: 'GraphQL' },
  //   navLabel: { kind: 'text', text: 'GraphQL' },
  //   description: (t) => t('GraphQLSite'),
  // },
]

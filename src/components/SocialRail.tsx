import { FacebookIcon, InstagramIcon, TikTokIcon, usableSocialUrl, XIcon, YouTubeIcon } from './SocialIcons'
import { useCustomizer } from '../hooks/useCustomizer'

const LINKS = [
  { key: 'instagram' as const, label: 'Instagram', short: 'IG', Icon: InstagramIcon, hover: 'hover:bg-[#C41E24]' },
  { key: 'tiktok' as const, label: 'TikTok', short: 'TT', Icon: TikTokIcon, hover: 'hover:bg-black' },
  { key: 'youtube' as const, label: 'YouTube', short: 'YT', Icon: YouTubeIcon, hover: 'hover:bg-[#E10600]' },
  { key: 'x' as const, label: 'X', short: 'X', Icon: XIcon, hover: 'hover:bg-neutral-800' },
  { key: 'facebook' as const, label: 'Facebook', short: 'FB', Icon: FacebookIcon, hover: 'hover:bg-[#1B3A6B]' },
]

type SocialRailPlacement = 'fixed' | 'hero' | 'inline' | 'flow'
type SocialRailPlace = 'top' | 'center' | 'bottom'

const FIXED: Record<SocialRailPlace, string> = {
  top: 'fixed right-3 top-32 z-30 hidden min-[1440px]:block',
  center: 'fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 min-[1440px]:block',
  bottom: 'fixed right-3 bottom-60 z-30 hidden min-[1440px]:block',
}

const HERO_SHOW = '[@media(min-width:768px)_and_(max-width:1439px)]:block'

const HERO: Record<SocialRailPlace, string> = {
  top: `absolute right-3 z-20 hidden md:bottom-auto md:top-8 ${HERO_SHOW}`,
  center: `absolute right-3 z-20 hidden md:bottom-auto md:top-1/2 md:-translate-y-1/2 ${HERO_SHOW}`,
  bottom: `absolute right-3 z-20 hidden md:bottom-24 ${HERO_SHOW}`,
}

const FLOW = 'relative z-20 mt-5 mb-6 ml-auto w-fit md:hidden'

const INLINE = 'mt-6 ml-auto w-fit min-[1440px]:hidden'

function railPlace(value: string): SocialRailPlace {
  return value === 'top' || value === 'bottom' ? value : 'center'
}

const CARD =
  'overflow-hidden rounded-2xl border border-white/15 bg-[#0D2240]/92 shadow-[0_10px_24px_rgba(6,16,32,0.32)] backdrop-blur-md'

export default function SocialRail({ placement = 'fixed' }: { placement?: SocialRailPlacement }) {
  const { data } = useCustomizer()
  const links = LINKS.flatMap(link => {
    const href = usableSocialUrl(data[link.key])
    return href ? [{ ...link, href }] : []
  })

  if (links.length === 0) return null

  const place = railPlace(data.socialRailPlace)
  const position =
    placement === 'fixed' ? FIXED[place] : placement === 'hero' ? HERO[place] : placement === 'flow' ? FLOW : INLINE
  const horizontal = placement === 'inline' || placement === 'flow'
  const listClass = horizontal ? `flex ${CARD}` : placement === 'hero' ? `flex w-auto md:block md:w-11 ${CARD}` : `w-11 ${CARD}`

  return (
    <nav
      aria-label="Redes sociales"
      data-social-rail={placement}
      data-social-place={place}
      className={`${position} print:hidden`}
    >
      <ul className={listClass}>
        {links.map(({ key, href, label, short, Icon, hover }, index) => (
          <li
            key={key}
            className={
              index === 0
                ? undefined
                : horizontal
                  ? 'border-l border-white/10'
                  : placement === 'hero'
                    ? 'border-white/10 max-md:border-l md:border-t'
                    : 'border-t border-white/10'
            }
          >
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className={`group flex flex-col items-center justify-center gap-0.5 px-2.5 py-2 text-white transition-colors ${hover}`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[8px] font-bold tracking-[0.14em] text-amber-200 group-hover:text-white">
                {short}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

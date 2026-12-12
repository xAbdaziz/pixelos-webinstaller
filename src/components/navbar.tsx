import { AppBar } from 'm3you'
import { ThemeMenu } from './theme-menu'

export default function Navbar() {
  return (
    <AppBar
      className="border-b border-(--md-sys-color-outline-variant) bg-(--md-sys-color-surface-container) px-[min(2vw,1rem)] [--md-sys-typescale-title-large-size:clamp(1rem,5vw,1.375rem)] [&_.md-app-bar\_\_label-block]:px-1.5"
      headline="PixelOS Flash Tool"
      leadingIcon={
        <a
          className="grid size-12 place-items-center"
          href="https://pixelos.net/"
          aria-label="PixelOS website"
        >
          <span className="size-10 bg-current mask-[url('/pixelos.svg')] mask-contain mask-center mask-no-repeat" />
        </a>
      }
      trailingIcons={<ThemeMenu />}
    />
  )
}

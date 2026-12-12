import { useTheme } from 'better-themes'
import { IconButton, Menu, MenuContent, MenuItem, MenuTrigger } from 'm3you'
import { MdContrast } from 'react-icons/md'

const themes = { system: 'Use system theme', light: 'Light', dark: 'Dark' }

export function ThemeMenu() {
  const { theme, setTheme } = useTheme()

  return (
    <Menu>
      <MenuTrigger
        aria-label="Choose theme"
        render={
          <IconButton variant="standard">
            <MdContrast size={24} aria-hidden="true" />
          </IconButton>
        }
      />
      <MenuContent align="end" aria-label="Theme">
        {Object.entries(themes).map(([value, label]) => (
          <MenuItem key={value} selected={theme === value} onClick={() => setTheme(value)}>
            {label}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  )
}

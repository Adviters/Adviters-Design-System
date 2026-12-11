import { useEffect, type ReactNode } from 'react'
import type { Decorator, Preview } from '@storybook/react-vite'
import { ThemeProvider } from '../src/theme/ThemeProvider'
import type { ThemeMode } from '../src/theme/theme'
import { useThemeStore } from '../src/theme/theme.store'
import '../src/styles.css'
import '../src/brands/example.css'

function ThemeDecorator({
  theme,
  brand,
  children,
}: {
  theme: ThemeMode
  brand: string
  children: ReactNode
}) {
  useEffect(() => {
    useThemeStore.getState().setTheme(theme)
    useThemeStore.getState().setBrand(brand)
  }, [theme, brand])

  return (
    <ThemeProvider brand={brand}>
      <div className="min-h-screen bg-bg p-6 text-text">{children}</div>
    </ThemeProvider>
  )
}

const withTheme: Decorator = (Story, context) => {
  const theme = (context.globals.theme ?? 'light') as ThemeMode
  const brand = String(context.globals.brand ?? 'siga')
  return (
    <ThemeDecorator theme={theme} brand={brand}>
      <Story />
    </ThemeDecorator>
  )
}

const preview: Preview = {
  decorators: [withTheme],
  initialGlobals: {
    theme: 'light',
    brand: 'siga',
  },
  globalTypes: {
    theme: {
      description: 'Color mode',
      toolbar: {
        title: 'Theme',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
          { value: 'system', title: 'System' },
        ],
        dynamicTitle: true,
      },
    },
    brand: {
      description: 'Brand tokens',
      toolbar: {
        title: 'Brand',
        items: [
          { value: 'siga', title: 'SIGA' },
          { value: 'example', title: 'Example' },
        ],
        dynamicTitle: true,
      },
    },
  },
}

export default preview

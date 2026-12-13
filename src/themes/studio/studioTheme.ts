import { defineTheme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'

export const studioTheme = defineTheme({
  name: 'studio',
  extends: neutralTheme,

  motion: { tempo: 0.9, character: 'crisp' },

  tokens: {
    '--color-accent': ['#1E5FD0', '#4690FF'],
    '--color-on-accent': ['#FFFFFF', '#FFFFFF'],

    '--color-background-body': ['#F7F8FA', '#000000'],
    '--color-background-surface': ['#FFFFFF', '#0C0C0C'],
    '--color-background-card': ['#FFFFFF', '#0C0C0C'],
    '--color-background-popover': ['#FFFFFF', '#141414'],
    '--color-background-muted': ['#0A0A0A0A', '#FFFFFF0F'],

    '--color-text-primary': ['#0A0A0A', '#FFFFFF'],
    '--color-text-secondary': ['#52525B', '#A1A1AA'],
    '--color-text-accent': ['#1E5FD0', '#4690FF'],

    '--color-icon-primary': ['#0A0A0A', '#FFFFFF'],
    '--color-icon-secondary': ['#52525B', '#A1A1AA'],
    '--color-icon-accent': ['#1E5FD0', '#4690FF'],

    '--color-border': ['#0A0A0A14', '#FFFFFF14'],
    '--color-border-emphasized': ['#0A0A0A2E', '#FFFFFF2E'],

    '--focus-outline-color': 'var(--color-accent)',
  },
})

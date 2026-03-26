import { createTheme, MantineColorsTuple } from '@mantine/core'

const mainColor: MantineColorsTuple = [
  '#f9f5eb',
  '#eae8e2',
  '#d0cec9',
  '#bdbbb6',
  '#9f9c96',
  '#918e87',
  '#8a877e',
  '#78746b',
  '#6b675c',
  '#5e584a',
]

const theme = createTheme({
  colors: { mainColor },
  primaryColor: 'mainColor',
  primaryShade: 9,
  fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  defaultRadius: 'md',
})

export default theme

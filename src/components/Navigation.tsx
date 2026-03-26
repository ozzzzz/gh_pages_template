import { Burger, Drawer, Group, SegmentedControl, Stack, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useTranslation } from 'react-i18next'
import { NavLink, useLocation } from 'react-router-dom'
import i18n from '../i18n/config'

const navLinks = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.about', to: '/about' },
]

const Navigation = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const [opened, { toggle, close }] = useDisclosure(false)

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  const handleLangChange = (lang: string) => {
    i18n.changeLanguage(lang.toLowerCase())
  }

  const currentLang = i18n.language?.slice(0, 2).toUpperCase() ?? 'EN'
  const validLang = ['EN', 'RU', 'SR'].includes(currentLang) ? currentLang : 'EN'

  const Links = ({ onClick }: { onClick?: () => void }) => (
    <>
      {navLinks.map(({ key, to }) => (
        <Text
          key={to}
          component={NavLink}
          to={to}
          fw={isActive(to) ? 700 : 400}
          style={{ textDecoration: 'none' }}
          onClick={onClick}
        >
          {t(key)}
        </Text>
      ))}
    </>
  )

  return (
    <>
      <Group h="100%" px="md" justify="space-between">
        <Group gap="xl" visibleFrom="sm">
          <Links />
        </Group>

        <SegmentedControl
          value={validLang}
          onChange={handleLangChange}
          data={['EN', 'RU', 'SR']}
          size="xs"
        />

        <Burger
          opened={opened}
          onClick={toggle}
          hiddenFrom="sm"
          size="sm"
          aria-label="Toggle navigation"
        />
      </Group>

      <Drawer
        opened={opened}
        onClose={close}
        size="100%"
        padding="md"
        hiddenFrom="sm"
      >
        <Stack gap="md" mt="lg">
          <Links onClick={close} />
        </Stack>
      </Drawer>
    </>
  )
}

export default Navigation

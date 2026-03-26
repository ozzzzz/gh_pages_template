import { Stack, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'

const Home = () => {
  const { t } = useTranslation()

  return (
    <Stack gap="md" className="max-w-2xl mx-auto py-12 px-4">
      <Title order={1}>{t('home.title')}</Title>
      <Text>{t('home.subtitle')}</Text>
    </Stack>
  )
}

export default Home

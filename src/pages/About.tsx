import { Stack, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'

const About = () => {
  const { t } = useTranslation()

  return (
    <Stack gap="md" className="max-w-2xl mx-auto py-12 px-4">
      <Title order={1}>{t('about.title')}</Title>
      <Text>{t('about.body')}</Text>
    </Stack>
  )
}

export default About

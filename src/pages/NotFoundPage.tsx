import { Button } from '@astryxdesign/core/Button'
import { VStack } from '@astryxdesign/core/Layout'
import { Heading, Text } from '@astryxdesign/core/Text'

export default function NotFoundPage() {
  return (
    <VStack gap={4} hAlign="center" vAlign="center" height="100%" padding={6}>
      <Heading level={1}>Страница не найдена</Heading>
      <Text color="secondary">Проверьте адрес или вернитесь на главную.</Text>
      <Button label="На главную" variant="primary" href="/" />
    </VStack>
  )
}

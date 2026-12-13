import { AspectRatio } from '@astryxdesign/core/AspectRatio'
import { Button } from '@astryxdesign/core/Button'
import { Icon } from '@astryxdesign/core/Icon'
import { HStack, VStack } from '@astryxdesign/core/Layout'
import { Section } from '@astryxdesign/core/Section'
import { Heading, Text } from '@astryxdesign/core/Text'
import { ArrowRight } from '@phosphor-icons/react'
import * as stylex from '@stylexjs/stylex'
import { defaultTenantSlug, getTenant } from '../lib/tenants'

const styles = stylex.create({
  heroSection: {
    marginInlineStart: 'auto',
    marginInlineEnd: 'auto',
  },
  heroFrame: {
    borderRadius: 'var(--radius-page)',
  },
})

export default function HomePage() {
  const tenant = getTenant(defaultTenantSlug)

  if (!tenant) {
    return (
      <VStack gap={6} padding={6} hAlign="center">
        <Heading level={1} type="display-2" justify="center">
          Настройки студии не найдены
        </Heading>
        <Text type="body" color="secondary" justify="center">
          Проверьте файл tenants/&lt;slug&gt;/tenant.json
        </Text>
      </VStack>
    )
  }

  return (
    <VStack gap={10} padding={6}>
      <VStack gap={6} hAlign="center">
        <VStack gap={3} hAlign="center">
          <Text type="label" color="accent" justify="center">
            {tenant.name}
          </Text>
          <Heading
            level={1}
            type="display-2"
            justify="center"
            textWrap="balance"
          >
            {tenant.tagline}
          </Heading>
          <Text
            type="body"
            color="secondary"
            justify="center"
            textWrap="balance"
          >
            {tenant.description}
          </Text>
        </VStack>
        <HStack gap={3}>
          <Button
            label="Записаться"
            variant="primary"
            size="lg"
            href={`/s/${tenant.slug}/booking`}
            endContent={<Icon icon={ArrowRight} size="sm" color="inherit" />}
          />
          <Button
            label="Услуги"
            variant="secondary"
            size="lg"
            href={`/s/${tenant.slug}/`}
          />
        </HStack>
      </VStack>
      <Section
        variant="transparent"
        padding={0}
        maxWidth={1200}
        xstyle={styles.heroSection}
      >
        <AspectRatio ratio={16 / 9} fit="cover" xstyle={styles.heroFrame}>
          <img src={tenant.heroImagePath} alt={`${tenant.name} — работы студии`} />
        </AspectRatio>
      </Section>
    </VStack>
  )
}

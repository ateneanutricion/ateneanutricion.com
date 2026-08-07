<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

function enterMotion(delay: number = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.6 },
  }
}
</script>

<template>
  <UPageHero
    :ui="{
      headline: 'font-mono text-xs tracking-[0.2em] text-fimmed uppercase',
      title: 'text-7xl font-black',
      description: 'max-w-[60ch] mx-auto text-sm sm:text-base leading-relaxed text-muted',
    }"
  >
    <template #headline>
      <Motion v-bind="enterMotion(0.1)">
        {{ t('eyebrow') }}
      </Motion>
    </template>

    <template #title>
      <Motion v-bind="enterMotion(0.2)">
        {{ t('title_1') }}
        <span class="text-primary-500">{{ t('title_2') }}</span>
        {{ t('title_3') }}
      </Motion>
    </template>

    <template #description>
      <Motion v-bind="enterMotion(0.3)">
        {{ t('description') }}
      </Motion>
    </template>

    <template #links>
      <Motion
        v-bind="enterMotion(0.4)"
        class="flex gap-4"
      >
        <UButton
          :label="t('cta_secondary')"
          to="#services"
          size="lg"
          color="neutral"
          variant="solid"
        />

        <UButton
          :label="t('cta_primary')"
          icon="i-simple-icons:whatsapp"
          size="lg"
          target="_blank"
          color="primary"
          to="https://api.whatsapp.com/send?phone=5214443159190&text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20nutricional."
        />
      </Motion>
    </template>
  </UPageHero>
</template>

<i18n lang="yaml">
es:
  eyebrow: Nutrición
  title_1: 'Tu'
  title_2: 'Mejor'
  title_3: 'Versión.'
  description: 'Asesoramiento nutricional personalizado para alcanzar tus objetivos de rendimiento deportivo, salud y composición corporal.'
  cta_primary: 'Contactanos'
  cta_secondary: 'Ver servicios'
en:
  eyebrow: Nutrition
  title_1: 'Your'
  title_2: 'Best'
  title_3: 'Version.'
  description: 'Personalized nutritional counseling to achieve your sports performance, health and body composition goals.'
  cta_primary: 'Contact us'
  cta_secondary: 'View services'
</i18n>

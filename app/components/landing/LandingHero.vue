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
          :label="t('cta.secondary')"
          to="/nosotros"
          size="lg"
          color="neutral"
          variant="solid"
        />

        <UButton
          :label="t('cta.primary')"
          icon="i-simple-icons:whatsapp"
          size="lg"
          target="_blank"
          color="primary"
          to="https://api.whatsapp.com/send?phone=5214443159190&text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20nutricional."
        />
      </Motion>
    </template>

    <Motion v-bind="enterMotion(0.4)">
      <div
        class="mx-auto max-w-[80ch] border-2 border-neutral-900 bg-neutral-50 p-8 dark:border-neutral-700 dark:bg-neutral-900"
      >
        <span class="font-mono text-[10px] tracking-[0.15em] text-neutral-400 uppercase">
          {{ t('philosophy.label') }}
        </span>
        <p class="mt-4 text-lg leading-relaxed font-light text-neutral-700 dark:text-neutral-300">
          "{{ t('philosophy.quote') }}"
        </p>
        <div class="bg-primary-500 mt-6 h-1 w-12" />
      </div>
    </Motion>
  </UPageHero>
</template>

<i18n lang="yaml">
es:
  eyebrow: 'Atenea Nutrición'
  title_1: 'Nutrición.'
  title_2: 'Deporte.'
  title_3: 'Salud.'
  description: 'Planes individualizados para un rendimiento óptimo y bienestar integral. Cada cuerpo es diferente — creamos tu plan con enfoque personalizado.'
  cta:
    primary: 'Contactanos'
    secondary: 'Saber más'
  philosophy:
    label: 'Filosofía'
    quote: 'Sabemos que cada cuerpo es diferente y nos apasiona crear cada plan con un enfoque personalizado.'
</i18n>

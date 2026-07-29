<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

interface Service {
  title: string
  description: string
  href: string
}

const services: Service[] = [
  {
    title: t('service_1_title'),
    description: t('service_1_desc'),
    href: '#nutricion', // TODO: Update this href when the Nutrition section is implemented
  },
  {
    title: t('service_2_title'),
    description: t('service_2_desc'),
    href: '#epigenetica', // TODO: Update this href when the Epigenetics section is implemented
  },
  {
    title: t('service_3_title'),
    description: t('service_3_desc'),
    href: '#psiconutricion',
  },
]
</script>

<template>
  <AppSection
    :headline="t('eyebrow')"
    :title="t('title')"
    #default="{ staggerMotion }"
  >
    <UPageGrid class="gap-6 sm:grid-cols-1 md:grid-cols-3">
      <Motion
        v-for="(service, i) in services"
        :key="service.title"
        v-bind="staggerMotion(i)"
        as="article"
        class="border-2 p-8"
      >
        <div class="bg-primary-500 mb-6 h-1 w-8" />

        <h3 class="text-lg font-bold">
          {{ service.title }}
        </h3>

        <p class="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {{ service.description }}
        </p>

        <UButton
          :to="service.href"
          :label="t('cta')"
          variant="link"
          color="neutral"
          class="mt-6"
          trailing-icon="i-lucide:arrow-right"
        />
      </Motion>
    </UPageGrid>
  </AppSection>
</template>

<i18n lang="yaml">
es:
  eyebrow: Servicios
  title: Lo que hacemos
  cta: Ver más
  service_1_title: Nutrición Clínica & Deportiva
  service_1_desc: Planes de alimentación individualizados para composición corporal, rendimiento deportivo y bienestar general.
  service_2_title: Epigenética
  service_2_desc: Test epigenéticos que identifican influencias ambientales en tu expresión genética para optimizar tu salud.
  service_3_title: Psiconutrición
  service_3_desc: Abordaje integral que trabaja aspectos conductuales, emocionales y cognitivos para mejorar tu relación con la comida.
en:
  eyebrow: Services
  title: What we do
  cta: View more
  service_1_title: Clinical & Sports Nutrition
  service_1_desc: Individualized meal plans for body composition, sports performance, and general wellness.
  service_2_title: Epigenetics
  service_2_desc: Epigenetic tests that identify environmental influences on your gene expression to optimize your health.
  service_3_title: Psychonutrition
  service_3_desc: Comprehensive approach working on behavioral, emotional, and cognitive aspects to improve your relationship with food.
</i18n>

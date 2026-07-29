<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

interface Step {
  number: string
  title: string
  description: string
}

const steps: Step[] = [
  {
    number: '01',
    title: t('step_1_title'),
    description: t('step_1_desc'),
  },
  {
    number: '02',
    title: t('step_2_title'),
    description: t('step_2_desc'),
  },
  {
    number: '03',
    title: t('step_3_title'),
    description: t('step_3_desc'),
  },
  {
    number: '04',
    title: t('step_4_title'),
    description: t('step_4_desc'),
  },
]
</script>

<template>
  <LandingSection
    :headline="t('eyebrow')"
    :title="t('title')"
    class="bg-neutral-100 dark:bg-neutral-950"
    #default="{ staggerMotion }"
  >
    <UPageGrid class="gap-8 lg:grid-cols-4">
      <Motion
        v-for="(step, i) in steps"
        :key="step.number"
        v-bind="staggerMotion(i)"
        as="article"
      >
        <span class="font-mono text-5xl font-black text-neutral-300 dark:text-neutral-800">
          {{ step.number }}
        </span>

        <h3 class="mt-4 text-lg font-bold">
          {{ step.title }}
        </h3>

        <p class="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {{ step.description }}
        </p>
      </Motion>
    </UPageGrid>
  </LandingSection>
</template>

<i18n lang="yaml">
es:
  eyebrow: Metodología
  title: Cómo trabajamos
  step_1_title: Valoración
  step_1_desc: Evaluamos tu historial clínico, hábitos alimenticios, composición corporal y objetivos.
  step_2_title: Diagnóstico
  step_2_desc: Identificamos factores que afectan tu salud y diseñamos una estrategia personalizada.
  step_3_title: Plan
  step_3_desc: Creamos un plan de alimentación y hábitos adaptado a tu estilo de vida y metas.
  step_4_title: Seguimiento
  step_4_desc: Acompañamiento continuo para ajustar el plan y asegurar resultados sostenibles.
en:
  eyebrow: Process
  title: How we work
  step_1_title: Assessment
  step_1_desc: We evaluate your clinical history, eating habits, body composition, and goals.
  step_2_title: Diagnosis
  step_2_desc: We identify factors affecting your health and design a personalized strategy.
  step_3_title: Plan
  step_3_desc: We create a nutrition and habit plan adapted to your lifestyle and goals.
  step_4_title: Follow-up
  step_4_desc: Continuous support to adjust the plan and ensure sustainable results.
</i18n>

<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

interface Area {
  title: string
  icon: string
  content: string
}

const areas: Area[] = [
  {
    title: t('area_1_title'),
    icon: 'i-lucide:heart-pulse',
    content: t('area_1_desc'),
  },
  {
    title: t('area_2_title'),
    icon: 'i-lucide:notepad-text',
    content: t('area_2_desc'),
  },
  {
    title: t('area_3_title'),
    icon: 'i-lucide:brain',
    content: t('area_3_desc'),
  },
  {
    title: t('area_4_title'),
    icon: 'i-lucide:brain-circuit',
    content: t('area_4_desc'),
  },
  {
    title: t('area_5_title'),
    icon: 'i-lucide:house-heart',
    content: t('area_5_desc'),
  },
]
</script>

<template>
  <LandingSection
    id="psiconutricion"
    :headline="t('eyebrow')"
    :title="t('title')"
    :description="t('description')"
    #default="{ staggerMotion }"
  >
    <UPageGrid class="gap-6">
      <Motion
        v-for="(area, i) in areas"
        :key="area.title"
        v-bind="staggerMotion(i)"
        as="article"
        class="border-2 p-6"
      >
        <UIcon
          :name="area.icon"
          class="text-primary-500 h-6 w-6"
        />

        <h3 class="mt-4 text-base font-bold">
          {{ area.title }}
        </h3>

        <p class="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {{ area.content }}
        </p>
      </Motion>
    </UPageGrid>
  </LandingSection>
</template>

<i18n lang="yaml">
es:
  eyebrow: Enfoque
  title: Psiconutrición
  description: Abordamos la nutrición desde una perspectiva integral, trabajando las áreas que influyen en tus hábitos alimenticios.
  area_1_title: Diagnóstico
  area_1_desc: Valoración del paciente para identificar factores predisponentes que deterioran el estado de salud.
  area_2_title: Área Conductual
  area_2_desc: Trabajo sobre los comportamientos que mantienen el problema, sobre aspectos psicológicos e ingesta de alimentos.
  area_3_title: Área Emocional
  area_3_desc: Trabajo sobre las emociones que pueden ser detonantes en ciertos comportamientos relacionados a algún TCA.
  area_4_title: Área Cognitiva
  area_4_desc: Trabajo sobre los pensamientos y emociones del paciente para transformar patrones contraproducentes.
  area_5_title: Mindful Eating
  area_5_desc: Técnicas de alimentación consciente para mejorar la relación con la comida con un abordaje integral.
en:
  eyebrow: Focus
  title: Psychonutrition
  description: We approach nutrition from a comprehensive perspective, working on the areas that influence your eating habits.
  area_1_title: Diagnosis
  area_1_desc: Patient assessment to identify predisposing factors that deteriorate health status.
  area_2_title: Behavioral Area
  area_2_desc: Work on behaviors that maintain the problem, addressing psychological aspects and food intake.
  area_3_title: Emotional Area
  area_3_desc: Work on emotions that can trigger certain behaviors related to eating disorders.
  area_4_title: Cognitive Area
  area_4_desc: Work on patient thoughts and emotions to transform counterproductive patterns.
  area_5_title: Mindful Eating
  area_5_desc: Conscious eating techniques to improve your relationship with food through a comprehensive approach.
</i18n>

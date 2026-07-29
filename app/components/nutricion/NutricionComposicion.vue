<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

interface PlanItem {
  label: string
}

interface Card {
  title: string
  label: string
  items: PlanItem[]
}

const cards: Card[] = [
  {
    label: t('card_1_label'),
    title: t('card_1_title'),
    items: [
      { label: t('card_1_item_1') },
      { label: t('card_1_item_2') },
      { label: t('card_1_item_3') },
      { label: t('card_1_item_4') },
      { label: t('card_1_item_5') },
    ],
  },
  {
    label: t('card_2_label'),
    title: t('card_2_title'),
    items: [
      { label: t('card_2_item_1') },
      { label: t('card_2_item_2') },
      { label: t('card_2_item_3') },
    ],
  },
]

function scrollMotion(delay: number = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    inViewOptions: { once: true, amount: 1 },
    transition: { delay, duration: 0.6 },
  }
}
</script>

<template>
  <AppSection
    :headline="t('eyebrow')"
    :title="t('title')"
    #default="{ staggerMotion }"
  >
    <Motion
      v-bind="scrollMotion()"
      as="p"
      class="max-w-[65ch] text-sm leading-relaxed text-neutral-600 dark:text-neutral-400"
    >
      {{ t('description') }}
    </Motion>

    <div class="mt-8 grid gap-8 sm:grid-cols-2">
      <Motion
        v-for="(card, i) in cards"
        :key="card.title"
        v-bind="staggerMotion(i, 0.5)"
        as="div"
        class="border-2 border-neutral-900 bg-primary-500 p-6 text-neutral-100 dark:border-neutral-700"
      >
        <div class="font-light">{{ card.label }}</div>
        <div class="text-2xl font-extrabold">{{ card.title }}</div>

        <ul class="mt-4 list-inside list-disc space-y-1 text-sm font-light">
          <li
            v-for="item in card.items"
            :key="item.label"
          >
            {{ item.label }}
          </li>
        </ul>
      </Motion>
    </div>
  </AppSection>
</template>

<i18n lang="yaml">
es:
  eyebrow: Fitness
  title: Composición corporal & fitness
  description: Sabemos que cada cuerpo es diferente y nos apasiona personalizar cada plan con un enfoque personalizado. Así como perder grasa corporal, ganar masa muscular, mejorar su salud u optimizar su rendimiento, creamos un plan de nutrición de acuerdo con sus objetivos.
  card_1_label: Consulta
  card_1_title: Nutricional
  card_1_item_1: Plan y guía de alimentación
  card_1_item_2: Lista de super
  card_1_item_3: Análisis de composición corporal
  card_1_item_4: Antropometría
  card_1_item_5: Lista de equivalentes
  card_2_label: Consulta
  card_2_title: '+ Entrenamiento'
  card_2_item_1: Plan nutricional individualizado
  card_2_item_2: Programación de entrenamiento físico
  card_2_item_3: Suplementación deportiva
en:
  eyebrow: Fitness
  title: Body composition & fitness
  description: We know every body is different and we are passionate about personalizing each plan. Whether losing body fat, gaining muscle mass, improving your health or optimizing your performance, we create a nutrition plan according to your goals.
  card_1_label: Consultation
  card_1_title: Nutritional
  card_1_item_1: Meal plan and guide
  card_1_item_2: Grocery list
  card_1_item_3: Body composition analysis
  card_1_item_4: Anthropometry
  card_1_item_5: Food equivalents list
  card_2_label: Consultation
  card_2_title: '+ Training'
  card_2_item_1: Individualized nutritional plan
  card_2_item_2: Physical training programming
  card_2_item_3: Sports supplementation
</i18n>

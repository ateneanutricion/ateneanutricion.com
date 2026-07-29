<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

interface ListItem {
  label: string
}

const checklist: ListItem[] = [
  { label: t('check_1') },
  { label: t('check_2') },
  { label: t('check_3') },
  { label: t('check_4') },
  { label: t('check_5') },
  { label: t('check_6') },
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
    <div class="grid gap-8 sm:grid-cols-2">
      <div class="space-y-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        <Motion
          v-for="(paragraph, i) in t('paragraphs', { returnObjects: true })"
          :key="i"
          v-bind="staggerMotion(i)"
          as="p"
        >
          {{ paragraph }}
        </Motion>
      </div>

      <Motion
        v-bind="scrollMotion(0.3)"
        as="div"
        class="border-2 border-neutral-900 bg-primary-500 p-6 text-neutral-100 dark:border-neutral-700"
      >
        <div class="font-light">{{ t('card_label') }}</div>
        <div class="text-2xl font-extrabold">{{ t('card_title') }}</div>

        <ul class="mt-4 list-inside list-disc space-y-1 text-sm font-light">
          <li
            v-for="item in checklist"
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
  eyebrow: Deporte
  title: Alto rendimiento & deporte
  paragraphs:
    - Entendemos la importancia de la nutrición en el rendimiento deportivo, cada atleta y deporte es único y requiere un programa personalizado adaptado a sus necesidades.
    - Desde deportistas amateur hasta atletas profesionales, creamos un programa y periodización nutricional para alcanzar tus metas de composición corporal y rendimiento deportivo.
    - En general, el objetivo de un nutricionista deportivo es ayudar a los atletas a maximizar su potencial a través de una nutrición adecuada y ayudarlos a alcanzar sus objetivos de rendimiento de una manera segura y saludable.
  card_label: Consulta
  card_title: Nutricional
  check_1: Periodización nutricional
  check_2: Pre, durante & post competencia
  check_3: Perfil antropométrico somatocarta
  check_4: Análisis de composición corporal
  check_5: Plan de hidratación & recuperación
  check_6: Plan de suplementación
en:
  eyebrow: Sports
  title: High performance & sports
  paragraphs:
    - We understand the importance of nutrition in sports performance, each athlete and sport is unique and requires a personalized program adapted to their needs.
    - From amateur athletes to professional athletes, we create a nutritional program and periodization to achieve your body composition and sports performance goals.
    - In general, the goal of a sports nutritionist is to help athletes maximize their potential through proper nutrition and help them achieve their performance goals in a safe and healthy way.
  card_label: Consultation
  card_title: Nutritional
  check_1: Nutritional periodization
  check_2: Pre, during & post competition
  check_3: Anthropometric profile somatocarta
  check_4: Body composition analysis
  check_5: Hydration & recovery plan
  check_6: Supplementation plan
</i18n>

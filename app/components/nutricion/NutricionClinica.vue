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
  { label: t('check_7') },
  { label: t('check_8') },
]

const specialties: ListItem[] = [
  { label: t('spec_1') },
  { label: t('spec_2') },
  { label: t('spec_3') },
  { label: t('spec_4') },
  { label: t('spec_5') },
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
      <Motion
        v-bind="scrollMotion()"
        as="div"
        class="border-2 border-neutral-900 bg-primary-500 p-6 text-neutral-100 dark:border-neutral-700 sm:order-last"
      >
        <div class="font-light">{{ t('card_label') }}</div>
        <div class="text-2xl font-extrabold">{{ t('card_title') }}</div>

        <ul class="mt-4 list-inside list-disc space-y-1 text-sm font-light">
          <li
            v-for="item in specialties"
            :key="item.label"
          >
            {{ item.label }}
          </li>
        </ul>
      </Motion>

      <div class="space-y-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        <p>{{ t('intro') }}</p>

        <ul class="list-inside list-disc space-y-1">
          <li
            v-for="(item, i) in checklist"
            :key="item.label"
          >
            <Motion
              v-bind="staggerMotion(i)"
              as="span"
            >
              {{ item.label }}
            </Motion>
          </li>
        </ul>
      </div>
    </div>
  </AppSection>
</template>

<i18n lang="yaml">
es:
  eyebrow: Clínica
  title: Clínica & metabólica
  intro: Eres único. Tu nutrición también debería serlo. Áreas especializadas de nutrición y manejo de enfermedades en las que se enfocan nuestros dietistas.
  card_label: Consulta
  card_title: Nutricional
  check_1: Diabetes
  check_2: SOAP
  check_3: Obesidad & control de peso
  check_4: Problemas gastrointestinales
  check_5: Embarazo & lactancia
  check_6: Trastornos conducta alimentaria
  check_7: Problemas cardiovasculares
  check_8: Recuperación cirugías bariátricas
  spec_1: Plan y guía de alimentación
  spec_2: Lista de super
  spec_3: Análisis de composición corporal
  spec_4: Antropometría
  spec_5: Lista de equivalentes
en:
  eyebrow: Clinical
  title: Clinical & metabolic
  intro: You are unique. Your nutrition should be too. Specialized areas of nutrition and disease management that our dietitians focus on.
  card_label: Consultation
  card_title: Nutritional
  check_1: Diabetes
  check_2: SOAP
  check_3: Obesity & weight control
  check_4: Gastrointestinal problems
  check_5: Pregnancy & lactation
  check_6: Eating disorders
  check_7: Cardiovascular problems
  check_8: Bariatric surgery recovery
  spec_1: Meal plan and guide
  spec_2: Grocery list
  spec_3: Body composition analysis
  spec_4: Anthropometry
  spec_5: Food equivalents list
</i18n>

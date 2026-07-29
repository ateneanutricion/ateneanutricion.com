<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

interface TrainingCard {
  icon: string
  label: string
  title: string
  description: string
}

const cards: TrainingCard[] = [
  {
    icon: 'i-lucide:dumbbell',
    label: t('card_1_label'),
    title: t('card_1_title'),
    description: t('card_1_desc'),
  },
  {
    icon: 'i-lucide:target',
    label: t('card_2_label'),
    title: t('card_2_title'),
    description: t('card_2_desc'),
  },
  {
    icon: 'i-lucide:trending-up',
    label: t('card_3_label'),
    title: t('card_3_title'),
    description: t('card_3_desc'),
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
  <section class="bg-neutral-900 px-6 py-24 sm:px-12 lg:px-16">
    <div class="mx-auto max-w-6xl">
      <span class="font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase">
        {{ t('eyebrow') }}
      </span>

      <h2 class="mt-2 text-3xl font-black tracking-tighter text-white sm:text-4xl">
        {{ t('title') }}
      </h2>

      <p class="mt-1 text-sm text-neutral-400">
        {{ t('subtitle') }}
      </p>

      <div class="mt-12 grid gap-6 sm:grid-cols-3">
        <Motion
          v-for="(card, i) in cards"
          :key="card.title"
          v-bind="scrollMotion(i * 0.1)"
          as="article"
          class="border-2 border-neutral-700 bg-neutral-900 p-6"
        >
          <div class="flex items-center gap-3">
            <UIcon
              :name="card.icon"
              class="text-primary-500 h-10 w-10 shrink-0"
            />
            <div>
              <div class="text-sm font-light text-neutral-400">{{ card.label }}</div>
              <div class="text-xl font-extrabold text-white">{{ card.title }}</div>
            </div>
          </div>

          <p class="mt-4 text-sm leading-relaxed text-neutral-400">
            {{ card.description }}
          </p>
        </Motion>
      </div>
    </div>
  </section>
</template>

<i18n lang="yaml">
es:
  eyebrow: Entrenamiento
  title: Entrenamiento Personalizado
  subtitle: El movimiento es fortaleza.
  card_1_label: Valoración
  card_1_title: Física
  card_1_desc: Mediante una valoración inicial identificaremos la intensidad, los ejercicios y el nivel de aptitud física actual. Para una programación personalizada de acuerdo a tus capacidades.
  card_2_label: Metas y
  card_2_title: Objetivos
  card_2_desc: Ganar fuerza, aumentar músculo, disminuir grasa o ser funcional. Establecer nuestra meta nos ayudará a mantener el enfoque y diseñar un programa de entrenamiento que se alinee con tus objetivos individuales.
  card_3_label: Sobrecarga
  card_3_title: Progresiva
  card_3_desc: Es importante progresar y desafiarte a ti mismo. Aumentando la intensidad de tus entrenamientos mientras tu condición física va mejorando. La progresión nos ayudará a evitar lesiones y a seguir viendo resultados a largo plazo.
en:
  eyebrow: Training
  title: Personalized Training
  subtitle: Movement is strength.
  card_1_label: Assessment
  card_1_title: Physical
  card_1_desc: Through an initial assessment we will identify the intensity, exercises and current fitness level. For a personalized program according to your abilities.
  card_2_label: Goals and
  card_2_title: Objectives
  card_2_desc: Gain strength, build muscle, lose fat or be functional. Setting our goal will help us stay focused and design a training program that aligns with your individual objectives.
  card_3_label: Progressive
  card_3_title: Overload
  card_3_desc: It is important to progress and challenge yourself. Increasing the intensity of your workouts as your fitness improves. Progression will help us avoid injuries and continue seeing long-term results.
</i18n>

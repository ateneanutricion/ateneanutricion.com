<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

interface Card {
  title: string
  icon: string
  image: string
  alt: string
}

const cards: Card[] = [
  {
    title: t('card_1_title'),
    icon: 'i-lucide:biceps-flexed',
    image: '/nutricion/fitness.jpeg',
    alt: t('card_1_alt'),
  },
  {
    title: t('card_2_title'),
    icon: 'i-lucide:dumbbell',
    image: '/nutricion/rendimiento.jpeg',
    alt: t('card_2_alt'),
  },
  {
    title: t('card_3_title'),
    icon: 'i-lucide:cherry',
    image: '/nutricion/clinica.jpg',
    alt: t('card_3_alt'),
  },
]
</script>

<template>
  <section
    id="services"
    class="px-6 py-24 sm:px-12 lg:px-16"
  >
    <div class="mx-auto max-w-6xl">
      <span class="font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase">
        {{ t('eyebrow') }}
      </span>

      <h2 class="mt-2 text-3xl font-black tracking-tighter sm:text-4xl">
        {{ t('title') }}
      </h2>

      <div class="mt-12 grid gap-6 sm:grid-cols-3">
        <article
          v-for="card in cards"
          :key="card.title"
          class="group relative aspect-[7/5] w-full overflow-hidden sm:aspect-square"
        >
          <img
            :src="card.image"
            :alt="card.alt"
            loading="lazy"
            class="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />

          <div class="bg-primary-500 absolute top-3 right-3 z-10 rounded-sm p-2 text-neutral-100">
            <UIcon
              :name="card.icon"
              class="h-5 w-5"
            />
          </div>

          <div class="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-neutral-900 p-4">
            <p class="text-xl font-bold text-white md:text-2xl">
              {{ card.title }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<i18n lang="yaml">
es:
  eyebrow: Especialidades
  title: Áreas de especialización
  card_1_title: Composición corporal & fitness
  card_1_alt: Pesa y botella de agua sobre una banca de ejercicio dentro de un gimnasio
  card_2_title: Alto rendimiento & deporte
  card_2_alt: Corredores en la linea de salida
  card_3_title: Clínica & metabólica
  card_3_alt: Diversos grupos alimenticios y una mano sosteniendo una manzana
en:
  eyebrow: Specialties
  title: Areas of expertise
  card_1_title: Body composition & fitness
  card_1_alt: Dumbbell and water bottle on an exercise bench inside a gym
  card_2_title: High performance & sports
  card_2_alt: Runners at the starting line
  card_3_title: Clinical & metabolic
  card_3_alt: Various food groups and a hand holding an apple
</i18n>

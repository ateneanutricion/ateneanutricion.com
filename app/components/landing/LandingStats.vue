<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

interface Stat {
  value: string
  label: string
}

const stats: Stat[] = [
  { value: '10+', label: t('stat_1') },
  { value: '500+', label: t('stat_2') },
  { value: '95%', label: t('stat_3') },
  { value: '3', label: t('stat_4') },
]
</script>

<template>
  <section
    class="border-y-2 border-neutral-900 bg-neutral-900 px-6 py-20 sm:px-12 lg:px-16 dark:border-neutral-700"
  >
    <div class="mx-auto max-w-6xl">
      <div class="grid gap-12 sm:grid-cols-4">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="text-center"
        >
          <span class="font-mono text-5xl font-black tracking-tighter text-white sm:text-6xl">
            {{ stat.value }}
          </span>
          <p class="mt-2 text-xs tracking-[0.15em] text-neutral-400 uppercase">
            {{ stat.label }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<i18n lang="yaml">
es:
  stat_1: Años de experiencia
  stat_2: Pacientes atendidos
  stat_3: Satisfacción
  stat_4: Especialidades
en:
  stat_1: Years of experience
  stat_2: Patients served
  stat_3: Satisfaction
  stat_4: Specialties
</i18n>

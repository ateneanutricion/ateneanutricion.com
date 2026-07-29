<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

interface Testimonial {
  quote: string
  author: string
  role: string
}

const testimonials: Testimonial[] = [
  {
    quote: t('quote_1'),
    author: t('author_1'),
    role: t('role_1'),
  },
  {
    quote: t('quote_2'),
    author: t('author_2'),
    role: t('role_2'),
  },
]
</script>

<template>
  <section
    class="border-y-2 border-neutral-900 px-6 py-24 sm:px-12 lg:px-16 dark:border-neutral-700"
  >
    <div class="mx-auto max-w-6xl">
      <span class="font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase">
        {{ t('eyebrow') }}
      </span>

      <h2 class="mt-2 text-3xl font-black tracking-tighter sm:text-4xl">
        {{ t('title') }}
      </h2>

      <div class="mt-12 grid gap-8 sm:grid-cols-2">
        <blockquote
          v-for="tItem in testimonials"
          :key="tItem.author"
          class="border-primary-500 border-l-4 pl-6"
        >
          <p class="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
            "{{ tItem.quote }}"
          </p>

          <footer class="mt-4">
            <span class="text-sm font-bold">
              {{ tItem.author }}
            </span>
            <span class="ml-2 font-mono text-[10px] tracking-[0.15em] text-neutral-500 uppercase">
              {{ tItem.role }}
            </span>
          </footer>
        </blockquote>
      </div>
    </div>
  </section>
</template>

<i18n lang="yaml">
es:
  eyebrow: Testimonios
  title: Lo que dicen nuestros pacientes
  quote_1: Gracias al plan personalizado logré mejorar mi composición corporal y mi rendimiento en el gimnasio. El acompañamiento fue clave para mantener la constancia.
  author_1: María G.
  role_1: Paciente nutrición deportiva
  quote_2: El test epigenético me ayudó a entender qué alimentos funcionan mejor para mi cuerpo. Un enfoque realmente innovador y efectivo.
  author_2: Carlos R.
  role_2: Paciente epigenética
en:
  eyebrow: Testimonials
  title: What our patients say
  quote_1: Thanks to the personalized plan I improved my body composition and gym performance. The ongoing support was key to staying consistent.
  author_1: María G.
  role_1: Sports nutrition patient
  quote_2: The epigenetic test helped me understand which foods work best for my body. A truly innovative and effective approach.
  author_2: Carlos R.
  role_2: Epigenetics patient
</i18n>
